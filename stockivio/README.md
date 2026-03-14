# Stockivio: High-Speed Stock Intelligence

Stockivio is a minimal, premium stock intelligence aggregator designed for modern traders. It features a "One-Click Analysis" dashboard with a dark-mode Fintech aesthetic.

## Project Folder Structure
```text
stockivio/
├── backend/
│   ├── main.py                # FastAPI server & data aggregation logic
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── package.json           # React dependencies (if using Node)
│   ├── tailwind.config.js     # FinTech aesthetic colors
│   └── src/
│       ├── index.css          # Global CSS & Tailwind imports
│       └── App.jsx            # Multi-widget Bento Grid Dashboard
└── README.md                  # Setup instructions
```

## Quick Start Guide

### 1. Start the Backend
```bash
# Navigate to the backend folder
cd stockivio/backend

# Create a virtual environment (optional but recommended)
python -m venv venv
venv\Scripts\activate   # (Windows)

# Install dependencies
pip install -r requirements.txt

# (Optional) Export your NewsAPI key for real headlines
# set NEWS_API_KEY=your_key_here

# Run the FastAPI server
uvicorn main:app --reload --port 8000
```
*The API will be available at http://localhost:8000/api/stock/{ticker}*

### 2. Start the Frontend (Vite + React)
```bash
# Navigate to frontend folder
cd stockivio/frontend

# Install dependencies (React, Vite, Tailwind, etc.)
npm install

# Start the development server
npm run dev
```

Your Stockivio application will now be running on `http://localhost:5173` (Frontend) and `http://localhost:8000` (Backend).
