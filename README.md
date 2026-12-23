# 🚀 TrustRoute-AI

**Location-Aware Parametric Insurance for Gig Workers**

---

## 📌 Overview

**TrustRoute-AI** is a smart prototype that provides **real-time, location-based income protection** for gig workers (Zomato, Swiggy, Blinkit, etc.).

It detects the user's **live location**, identifies **external disruptions** (pollution, rain, curfew, outage), and calculates **insurance payout automatically** using a parametric model.

---

## 🎯 Problem Statement

Gig workers face unpredictable income loss due to:

* 🌧️ Weather disruptions (rain, floods)
* 🌫️ Pollution spikes
* 🚫 Curfews / restrictions
* ⚡ Power or network outages

Traditional insurance:

* Is slow
* Requires manual claims
* Not designed for gig economy

---

## 💡 Solution

TrustRoute-AI provides:

* 📍 **Live location detection**
* 🧠 **AI-based disruption detection**
* 💸 **Instant payout calculation**
* ⭐ **Trust score system**
* 🛡️ **Fraud-aware claim evaluation**

---

## ⚙️ Features

### 🔐 Authentication System

* User Registration & Login
* Data stored using localStorage (demo)

### 💼 Insurance Plan Selection

* Weekly plans (Basic, Standard, Platinum, Diamond)
* Coverage activation simulation

### 📍 Live Location Detection

* Uses browser geolocation API
* Converts coordinates → real region name using backend

### 🌦️ Disruption Detection

* Detects:

  * Pollution
  * Rain
  * Curfew
  * Outage
* Displays condition on dashboard

### 💰 Smart Payout Engine

* Calculates loss and payout instantly
* Based on detected condition

### ⭐ Trust Score System

* Based on:

  * Income
  * Platform
  * City
* Helps in fraud detection

### 🛡️ Fraud Detection Layer

* Risk classification:

  * Low
  * Medium
  * High
* Provides claim decision:

  * Approved
  * Manual Review
  * Flagged

---

## 🧱 Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Python (FastAPI)

### APIs Used

* OpenStreetMap (Reverse Geocoding)

---

## 📂 Project Structure

```
TrustRoute-AI/
│
├── auth.html        # Login & Register page
├── plans.html       # Plan selection page
├── index.html       # Dashboard
├── script.js        # Frontend logic
├── main.py          # Backend (FastAPI)
├── cleancity.jpg    # Background image for safe condition
└── README.md
```

---

## 🚀 How to Run

### 1️⃣ Install Dependencies

```bash
pip install fastapi uvicorn requests
```

### 2️⃣ Start Backend

```bash
uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

### 3️⃣ Run Frontend

* Open `auth.html` in browser
* Register → Login → Select Plan → Dashboard

---

## 🔄 Application Flow

```
User Login/Register
        ↓
Select Insurance Plan
        ↓
Activate Coverage
        ↓
Dashboard Loads
        ↓
Location Permission Granted
        ↓
Backend Detects:
   - Region
   - Condition
        ↓
System Calculates:
   - Loss
   - Payout
   - Trust Score
   - Fraud Risk
        ↓
Displays Results
```

---

## 🧠 How It Works

1. Browser gets **user location (lat/lon)**
2. Backend converts it to **region name**
3. Backend detects **condition type**
4. System calculates:

   * Loss
   * Payout
5. Trust score + fraud check applied
6. Dashboard updates dynamically

---

## 📊 Example Output

* 📍 Location: *Khar, Mumbai*
* 🌫️ Condition: *High Pollution detected*
* 💸 Payout: ₹1500
* ⭐ Trust Score: 90
* 🛡️ Fraud Risk: Low
* ✅ Claim Decision: Approved

---

## ⚠️ Limitations (Prototype)

* Condition detection is simulated
* No real payment gateway
* No real-time external APIs (weather/pollution)
* Authentication is local (not secure)

---

## 🔮 Future Improvements

* Integrate real APIs (AQI, weather, govt alerts)
* Add real payment gateway (Stripe/Razorpay)
* Use database (MongoDB/Firebase)
* Implement real fraud detection ML model
* Mobile app version

---

## 🏁 Conclusion

TrustRoute-AI demonstrates how **AI + real-time location + parametric insurance** can protect gig workers from sudden income loss.

It creates a **fair, fast, and fraud-aware insurance system** tailored for the gig economy.

---

## 👩‍💻 Author

Developed as part of **Guidewire Hackathon Prototype**

---

## ⭐ Final Note

This is a **working prototype** demonstrating:

* Real-time location detection
* Smart insurance logic
* End-to-end user flow

---

✨ *Thank you for reviewing TrustRoute-AI!*
