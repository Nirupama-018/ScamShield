# ScamShield 360

An AI-powered cyber scam detection and awareness platform designed to help users identify fraudulent messages, understand scam tactics, and stay informed about emerging scam trends.

ScamShield 360 combines Large Language Models, community-driven threat intelligence, and interactive cybersecurity education into a single platform focused on improving digital safety.

---

## Features

### 🤖 AI Scam Analyzer

* Analyze suspicious messages using AI.
* Detect common scam patterns and social engineering techniques.
* Generate an overall scam risk score.
* Explain why a message is considered suspicious.

### 📍 Community Threat Radar

* Community-reported scam incidents.
* Regional scam trend visualization.
* Identify emerging scam hotspots.
* Crowd-powered scam intelligence.

### 🎭 Phishing Simulation

* Interactive phishing awareness exercises.
* Practice identifying suspicious messages.
* Immediate feedback with explanations.

### 📚 Awareness Lab

* Cybersecurity awareness resources.
* Educational content on online scams.
* Learn how to recognize common fraud techniques.

### 📱 Multimodal Input

Supports analysis through:

* Typed text
* Pasted messages
* Uploaded content (where supported)

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

### Backend

* FastAPI
* Python

### AI & Data

* LLM-powered scam analysis
* JSON-based threat data
* Community reporting system

---

## Project Structure

```text
ScamShield/
│
├── Backend/
│   ├── routers/
│   ├── services/
│   ├── models/
│   ├── utils/
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## Getting Started

### Backend

Navigate to the backend folder:

```bash
cd Backend
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the API server:

```bash
python main.py
```

---

### Frontend

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Future Improvements

* Image-based scam detection
* Voice call scam analysis
* Browser extension
* WhatsApp integration
* Personalized scam alerts
* User accounts and reporting history
* Advanced analytics dashboard

---

## Motivation

With the increasing sophistication of online scams, users need more than traditional spam filters. ScamShield 360 aims to combine artificial intelligence, community intelligence, and cybersecurity education to help people make safer decisions online.

---

## Team

Developed as a collaborative software project focused on AI-assisted cyber scam detection and digital awareness.
