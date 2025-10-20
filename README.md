# 📬 ReachInbox Onebox Email Aggregator

This project is a full-stack feature-rich **Onebox Email Aggregator** built for the ReachInbox Associate Backend Engineer Assignment. It allows you to connect multiple IMAP email accounts, synchronize in real-time, store and search emails via Elasticsearch, categorize emails using AI, and notify users via Slack and webhooks.


## 🛠 Tech Stack

- **Backend:** Node.js, TypeScript, Express, Nodemailer, IMAP
- **Frontend:** React.js + Vite, TailwindCSS
- **Search Engine:** Elasticsearch via Docker
- **AI Categorization:** OpenAI (GPT-based)
- **Notifications:** Slack Webhooks, [webhook.site](https://webhook.site)
- **Storage:** JSON-based persistence for session data

## ⚙️ Setup Instructions

### 1. Clone & Unzip
Unzip the `ReachInbox_Onebox_Project.zip` and open it in your preferred IDE.

---

### 2. 🔧 Configure Environment Variables

#### Backend (`backend/.env`)
```env
IMAP_USER_1=your_email_1@example.com
IMAP_PASS_1=your_password_1
IMAP_USER_2=your_email_2@example.com
IMAP_PASS_2=your_password_2

ELASTICSEARCH_NODE=http://localhost:9200

OPENAI_API_KEY=your_openai_key_here

SLACK_WEBHOOK_URL=https://hooks.slack.com/services/XXX/YYY/ZZZ
EXTERNAL_WEBHOOK_URL=https://webhook.site/your-url
```

#### Frontend (`frontend/.env`)
```env
VITE_BACKEND_URL=http://localhost:3000
```

---

### 3. 🐳 Start Elasticsearch via Docker

```bash
cd backend
docker-compose up -d
```

---

### 4. 🚀 Run Backend Server

```bash
cd backend
npm install
npm run dev
```
- Backend starts at `http://localhost:3000`

---

### 5. 🌐 Run Frontend App

```bash
cd frontend
npm install
npm run dev
```
- Frontend available at `http://localhost:5173`

---


## 🧪 API Testing with Postman

The backend supports full CRUD and sync testing via Postman. You can test:
- `/api/emails` — Get synced emails
- `/api/search` — Elasticsearch queries
- `/api/label` — Apply AI categorization
- `/api/notify` — Slack/Webhook trigger test

---






