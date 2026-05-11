# ElderGuard AI - Installation & Setup Guide

## System Overview
ElderGuard AI is a real-time surveillance system designed for care homes. It uses a Node.js + Express backend, React.js frontend, and a Python-based deep learning model for violence detection.

## 1. Backend Setup (Node.js)
1. Navigate to the root directory.
2. Install dependencies: `npm install`
3. Configure `.env` file:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Secret for auth tokens
   - `EMAIL_USER` / `EMAIL_PASS`: For alert notifications
4. Start the server: `npm run dev`

## 2. Frontend Setup (React)
- The frontend is served via the main Express server in development.
- Built using Vite for high performance.
- Features: Tailwind CSS 4, Framer Motion, Recharts.

## 3. AI Model Setup (Python)
1. Navigate to `/ai-model`.
2. Install Python requirements: `pip install flask opencv-python tensorflow numpy`
3. Run the AI API: `python api/app.py`
4. The Node server will communicate with this API for real-time analysis.

## 4. Key Features Demo
- **Live Monitor**: Open the Live Monitor page and start the camera. The system will simulate real-time AI analysis.
- **Alert System**: If a high-violence probability is detected, a full-screen alert and siren will trigger.
- **Dashboard**: View historical trends and risk statistics.

## Deployment Guide
- **Frontend/Backend**: Can be deployed to Cloud Run or Render.
- **AI Model**: Deploy to a GPU-enabled instance (AWS EC2 G4dn or similar) for production performance.
- **Database**: Use MongoDB Atlas for managed cloud storage.
