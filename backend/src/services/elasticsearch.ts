import { Client } from '@elastic/elasticsearch';

// Connect to Elasticsearch
const client = new Client({ node: 'http://localhost:9200' });

/**
 * Store an email in Elasticsearch
 */
export const storeEmail = async (email: any, account: string) => {
  await client.index({
    index: 'emails',
    body: {
      subject: email.subject,
      from: email.from?.text || email.from || '',
      to: email.to?.text || email.to || '',
      text: email.text || '',
      html: email.html || '',
      date: email.date || new Date(),
      account,
      folder: 'INBOX',
    },
    refresh : 'wait_for',
  });
};

/**
 * Search emails from Elasticsearch
 */
export const searchEmails = async (query: string, account?: string, folder?: string) => {
  const must: any[] = [];

  if (query && query.trim() !== '') {
    must.push({
      multi_match: {
        query,
        fields: ['subject', 'text', 'from', 'to'],
      },
    });
  } else {
    must.push({ match_all: {} }); // return all emails if no query
  }

  if (account) must.push({ match: { account } });
  if (folder) must.push({ match: { folder } });

  const result = await client.search({
    index: 'emails',
    size: 50,
    query: { bool: { must } },
  });

  return result.hits.hits.map((hit: any) => hit._source);
};
