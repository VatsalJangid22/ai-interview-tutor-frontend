# 🤖 AI Interview Tutor

**AI Interview Tutor** is a smart web platform that helps users prepare for interviews using **Artificial Intelligence**.  
It analyzes resumes, understands job profiles, and generates **custom interview questions, notes, and interactive AI chat** — all personalized for each user.

---

## 🧭 Overview

This project demonstrates a full-stack **AI-integrated interview preparation system** with:
- Secure **JWT-based authentication**
- Resume upload and **vector embedding** storage in **QdrantDB**
- **Groq AI API** for LLM-based content generation
- Interactive **AI chat** that understands user resumes
- **Dockerized backend** for easy deployment

It’s designed as a showcase of practical AI + web integration and backend engineering skills.

---

## ⚙️ Key Features

### 🔐 Authentication
- User registration, login, logout with **JWT-based session management**
- Protected routes and token validation middleware

### 📄 Resume Intelligence
- Upload resume (PDF)
- Resume is parsed and embedded using **vector embeddings**
- Stored in **QdrantDB** for contextual AI interactions

### 🧠 AI-Powered Capabilities
- Generates **interview questions** based on resume and job role
- Creates **concise, role-specific notes**
- Offers **AI chat** with context from user’s own resume
- Powered by **Groq AI API** (LLM)

### 💬 Chat with AI
- Users can ask questions about their resume, role, or interview preparation
- AI retrieves semantic context from embeddings to give personalized answers

---

## 🧩 Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | React (Vite), Tailwind CSS, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (User data), QdrantDB (Vector embeddings) |
| **AI/LLM** | Groq AI API |
| **Auth** | JWT |
| **Deployment** | Docker, Render (Backend), Render (Frontend) |
