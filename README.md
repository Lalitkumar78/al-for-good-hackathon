📦 AI-Based Inventory Heatmap & Stock-Out Alert System
🧩 Overview

This project is a prototype developed for the AI for Good Hackathon.
It aims to prevent shortages of essential goods such as medicines, food items, and daily necessities by using AI-based data analysis and early stock-out prediction.

The system provides a simple dashboard that displays inventory status and generates alerts when an item is likely to run out of stock.

❗ Problem Statement

Shortages of essential goods often occur due to:

Lack of real-time inventory visibility

Poor demand forecasting

Delayed restocking decisions

These issues can seriously affect people during emergencies and high-demand situations.

💡 Proposed Solution

We propose an AI-Based Inventory Heatmap & Stock-Out Alert System that:

Monitors inventory data from multiple locations

Visualizes stock levels using color indicators

Predicts stock-out risks using basic AI logic

Generates early alerts for timely action

⚙️ Technology Stack

Frontend: HTML, CSS, JavaScript

Backend: Python (Flask)

Data Handling: CSV, Pandas

AI / Analytics: Basic demand prediction logic

Tools: VS Code, GitHub

🧠 AI Logic (Prototype Level)

Analyze current stock levels

Compare stock with average daily usage

Predict possible stock-out within the next few days

Generate alerts for low-stock items

📁 Project Structure
ai-inventory-stockout-system/
│
├── backend/
│   └── app.py
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── data/
│   └── inventory.csv
└── README.md

▶️ How to Run the Project
Step 1: Install Requirements
pip install flask pandas flask-cors

Step 2: Run Backend
cd backend
python app.py


Server will start at:

http://127.0.0.1:5000

Step 3: Run Frontend

Open frontend/index.html in any web browser

📊 Sample Output

Inventory list with color indicators

Red color for low stock items

Alert messages for predicted stock-outs

🌍 Impact

Prevents shortages of essential goods

Improves supply-chain planning

Supports social welfare and public safety

🚀 Future Enhancements

Real-time database integration

Advanced ML-based demand forecasting

IoT-based inventory tracking

Mobile application support

👥 Team

Lalit verma (Solo Participant)

📜 License

This project is created for educational and hackathon purposes only.