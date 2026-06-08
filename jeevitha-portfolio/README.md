# 🚀 Jeevitha V S — Full Stack Portfolio

A complete full-stack portfolio website built with **Node.js**, **Express**, **MongoDB**, and **Vanilla JS**.

---

## 📁 Project Structure

```
jeevitha-portfolio/
├── server.js              # Main Express server
├── package.json
├── .env.example           # Environment variables template
├── config/
│   └── db.js              # MongoDB connection
├── models/
│   ├── Contact.js         # Contact form model
│   └── Visitor.js         # Visitor tracking model
├── routes/
│   ├── api.js             # Portfolio data API
│   └── contact.js         # Contact form API + rate limiting
└── public/                # Static frontend files
    ├── index.html
    ├── css/style.css
    ├── js/main.js
    └── images/profile.jpg
```

---

## ⚙️ Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and email credentials
```

### 3. Start the server
```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

### 4. Open in browser
```
http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/portfolio` | All portfolio data |
| GET | `/api/skills` | Skills list |
| GET | `/api/projects` | Projects list |
| GET | `/api/education` | Education history |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | View messages (admin) |

### Admin Access
```bash
# View contact messages
curl -H "x-admin-key: jeevitha-admin-2025" http://localhost:3000/api/contact
```

---

## 🛡️ Features

- **Rate Limiting** – Contact form limited to 5 requests/15 min
- **Input Validation** – Server & client-side validation
- **MongoDB Fallback** – Works without DB (in-memory storage)
- **Helmet.js** – Security HTTP headers
- **CORS** – Configured for API access
- **Responsive** – Mobile-first design
- **Scroll Reveal** – Smooth section animations

---

## 🔧 .env Configuration

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/portfolio
EMAIL_USER=vsjeevitha2006@gmail.com
EMAIL_PASS=your_gmail_app_password
NODE_ENV=production
ADMIN_KEY=your_secret_admin_key
```

---

## 📦 Tech Stack

**Backend:** Node.js · Express.js · MongoDB · Mongoose  
**Frontend:** HTML5 · CSS3 · Vanilla JavaScript  
**Libraries:** Helmet · CORS · Morgan · express-rate-limit · Nodemailer  

---

*Built by Jeevitha V S — vsjeevitha2006@gmail.com*
