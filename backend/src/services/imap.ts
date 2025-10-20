import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { storeEmail } from './elasticsearch';
import dotenv from 'dotenv';

dotenv.config();

const accounts = [
  {
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: { user: process.env.EMAIL_USER_1!, pass: process.env.EMAIL_PASS_1! },
  },
  {
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: { user: process.env.EMAIL_USER_2!, pass: process.env.EMAIL_PASS_2! },
  },
];

export const startIMAPListeners = async () => {
  for (const config of accounts) {
    const client = new ImapFlow(config);

    try {
      await client.connect();
      console.log(`✅ Connected to IMAP for user: ${config.auth.user}`);

      // --- Socket timeout handling ---
      const socket = (client as any).client?.socket;
      if (socket) {
        socket.setTimeout(60000); // 60 seconds
        socket.on('timeout', () => {
          console.error(`⚠️ Socket timeout for user: ${config.auth.user}`);
          try {
            client.close(); // No await / no .catch()
          } catch (err) {
            console.error(`Error closing client for ${config.auth.user}:`, err);
          }
        });
      }

      await client.mailboxOpen('INBOX');
      console.log(`📬 Mailbox opened for user: ${config.auth.user}`);

      // Fetch last 30 days
      const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      console.log(`📅 Fetching emails since: ${since.toISOString()} for user: ${config.auth.user}`);

      for await (const msg of client.fetch({ since }, { envelope: true, source: true })) {
        if ((msg as any).source) {
          const parsed = await simpleParser((msg as any).source);
          await storeEmail(parsed, config.auth.user);
          console.log(`💾 Stored email from ${parsed.from?.text} for user: ${config.auth.user}`);
        }
      }

      // --- Listen for new emails ---
      client.on('exists', async () => {
        console.log(`📥 New email detected for user: ${config.auth.user}`);
        const lock = await client.getMailboxLock('INBOX');

        try {
          const latest = await client.fetchOne('*', { source: true });
          if (latest && (latest as any).source) {
            const parsed = await simpleParser((latest as any).source);
            await storeEmail(parsed, config.auth.user);
            console.log(`✨ Stored new email from ${parsed.from?.text} for user: ${config.auth.user}`);
          }
        } catch (err) {
          console.error(`❌ Error fetching new email for user ${config.auth.user}:`, err);
        } finally {
          lock.release();
        }
      });
    } catch (err) {
      console.error(`❌ Failed to connect/process emails for user ${config.auth.user}:`, err);
    }
  }
};
