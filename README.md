# 📈 Stockivio: High-Speed Stock Intelligence

Stockivio is a minimal, premium stock intelligence aggregator designed for modern traders. It features a **"One-Click Analysis"** dashboard wrapped in a high-performance, dark-mode Fintech aesthetic.

---

## ✨ Key Features
* **Bento Grid Dashboard:** A high-density, multi-widget interface for rapid data consumption.
* **Real-Time Aggregation:** FastAPI backend for sub-second data fetching and news processing.
* **FinTech Aesthetic:** Custom Tailwind configuration optimized for dark-mode data visualization.
* **One-Click Deep Dives:** Instantly transition from high-level overviews to granular ticker analysis.

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, Vite, Tailwind CSS, Lucide Icons |
| **Backend** | Python, FastAPI, Uvicorn |
| **Data Sources** | NewsAPI (Optional), Yahoo Finance / Alpha Vantage |

---

## 📂 Project Structure
```text
stockivio/
├── backend/
│   ├── main.py                # FastAPI server & data aggregation logic
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── package.json           # React dependencies
│   ├── tailwind.config.js     # FinTech aesthetic colors
│   └── src/
│       ├── index.css          # Global CSS & Tailwind imports
│       └── App.jsx            # Multi-widget Bento Grid Dashboard
└── README.md                  # Setup instructions
🚀 Quick Start Guide
1. Backend Setup
Bash
# Navigate to the backend folder
cd stockivio/backend

# Create and activate a virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate   
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# (Optional) Export your NewsAPI key
export NEWS_API_KEY=your_key_here

# Run the FastAPI server
uvicorn main:app --reload --port 8000
Note: The API will be available at http://localhost:8000/api/stock/{ticker}

2. Frontend Setup (Vite + React)
Bash
# Navigate to frontend folder
cd stockivio/frontend

# Install dependencies
npm install

# Start the development server
npm run dev
The application will now be running at:

Frontend: http://localhost:5173

Backend: http://localhost:8000
