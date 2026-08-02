# 🌾 AGRIVISTA – Full Stack AgriTech Marketplace

**Live Demo:** https://agrivista-mu.vercel.app

**Backend API:** https://agrivista-api.onrender.com

**GitHub Repository:** https://github.com/biprodipdas/agrivista

AGRIVISTA is a production-ready **AgriTech marketplace platform** that connects **Farmers, Buyers, Consumers, and Admins** in a single digital ecosystem. The platform supports product listing, contract farming, resale marketplace, inventory management, online payments, analytics, and farmer-focused smart features such as weather updates and multilingual support.

---

## ✨ Key Features

* 🌐 **Multilingual Support** – English, Bengali, and Hindi
* 👨‍🌾 **Farmer Dashboard** with product management and order tracking
* 💬 **Farmer Chat / Communication System**
* 🌦️ **Real-time Weather Information** for agricultural planning
* 🤖 **AI-powered Assistance** using Gemini API
* 🛒 Product marketplace with cart, wishlist, and checkout
* 🔁 Resale marketplace for buyers and consumers
* 📄 Contract farming workflow with negotiation support
* 🏬 Inventory and warehouse management
* 💳 Razorpay payment gateway integration
* 🏦 Bank account verification and payout requests
* 📊 Admin analytics dashboard with charts and KPIs
* ☁️ Cloudinary image upload support
* 🔐 JWT authentication and password reset via email
* 📱 Fully responsive design for desktop and mobile

---

## 🧑‍💻 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router
* Axios

### Backend

* Node.js
* Express.js
* JWT Authentication

### Database

* PostgreSQL (Neon)

### Cloud & Deployment

* Vercel (Frontend)
* Render (Backend)
* Cloudinary (Media Storage)

### Payment

* Razorpay

---

## 📁 Project Structure

```text
AGRIVISTA/
├── agrivista-client/   # Frontend (React + Vite)
└── backend/            # Backend (Node.js + Express)
```

---

## 🚀 Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/biprodipdas/agrivista.git
cd agrivista
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000
DATABASE_URL=your_neon_database_url
JWT_SECRET=your_secret
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret
FRONTEND_URL=http://localhost:5173
```

Start backend:

```bash
npm start
```

### 3. Setup Frontend

```bash
cd ../agrivista-client
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

---

## 🌐 Production Deployment

### Frontend (Vercel)

Environment Variable:

```env
VITE_API_URL=https://agrivista-api.onrender.com/api
```

### Backend (Render)

Environment Variables:

* DATABASE_URL
* JWT_SECRET
* RAZORPAY_KEY_ID
* RAZORPAY_KEY_SECRET
* FRONTEND_URL
* NODE_ENV=production

---

## 📸 Screenshots

### Home Page
<img width="1360" height="647" alt="Public page" src="https://github.com/user-attachments/assets/dfb725e5-84e1-40c7-8deb-ccb2de9383b3" />

### Farmer Dashboard

<img width="1354" height="647" alt="farmer page" src="https://github.com/user-attachments/assets/6720ab10-9945-48d2-a946-f1330c2f9e94" />


### Marketplace

<img width="1353" height="658" alt="Screenshot 2026-08-01 114741" src="https://github.com/user-attachments/assets/d9675e8c-372f-4ef8-8261-a1baeb05b394" />


### Admin Analytics

<img width="1325" height="627" alt="Adminpage" src="https://github.com/user-attachments/assets/8090438e-a64e-48cf-87f4-aff6c8c5a51c" />

![Uploading Screenshot 2026-08-01 114741.png…]()

---

## 📌 Future Enhancements

* Real-time chat with WebSocket
* Crop disease detection using AI
* SMS / WhatsApp notifications
* Advanced sales forecasting
* Mobile application (Android / iOS)

---

## 🎓 Academic Information

**Project Title:** AGRIVISTA – Full Stack AgriTech Marketplace

**Degree:** B.Tech in Computer Science & Engineering

**University:** Maulana Abul Kalam Azad University of Technology (MAKAUT)

---

## 👤 Author

**Biprodip Das**

* GitHub: https://github.com/biprodipdas
* LinkedIn: www.linkedin.com/in/biprodip-das-048b54259

---

## 📄 License

This project is developed for educational and portfolio purposes.
