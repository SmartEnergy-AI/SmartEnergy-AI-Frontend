# SmartEnergy AI – Frontend

## Project Overview

SmartEnergy AI is an intelligent household electricity consumption forecasting and energy management system.

This frontend provides a simple and user-friendly interface that allows households to predict future electricity consumption, estimate electricity bills and manage their monthly energy budget.

## Key Features

### Energy Dashboard

- Electricity consumption overview
- Predicted electricity consumption
- Estimated monthly electricity bills
- Interactive consumption charts
- Quick navigation to important features

### Electricity Consumption Prediction

- Seven days of historical consumption as input
- One-day, seven-day and thirty-day forecasting
- Future electricity consumption visualization
- Estimated monthly electricity bills
- Prediction reliability information

### Electricity Bill Estimator

- Sri Lankan domestic electricity tariff calculations
- Manual consumption input
- Integration with the latest monthly prediction
- Energy charge and fixed charge breakdown

### Energy Budget Planner

- Monthly electricity budget analysis
- Recommended consumption targets
- Required consumption reduction
- Budget utilization analysis

### Consumption History

- Historical electricity consumption visualization
- Consumption pattern analysis

### Prediction Insights

- Forecasting model information
- Prediction reliability and limitations

### Energy Saving Tips

- Practical household energy-saving recommendations
- Electricity cost reduction guidance

### User Account

- Demo user registration and login
- Profile management
- Monthly budget and energy-saving targets
- Logout functionality

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Recharts
- Lucide React
- LocalStorage
- REST API integration

## System Architecture

The React frontend communicates with the Flask backend through REST APIs.

The backend uses a custom Hybrid Forecasting Model combining Linear Regression and average-based forecasting.

**User → React Frontend → Flask REST API → Hybrid Forecasting Model**

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Active SmartEnergy AI backend

### Installation

Clone the repository:

```bash
git clone https://github.com/SmartEnergy-AI/SmartEnergy-AI-Frontend.git
```

Navigate to the project directory:

```bash
cd SmartEnergy-AI-Frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure the backend URL:

```env
VITE_API_URL=https://your-ngrok-url.ngrok-free.app
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Backend Repository

[SmartEnergy AI Backend](https://github.com/SmartEnergy-AI/SmartEnergy-AI-Backend)

## User Interface

The application features a modern green-themed interface with responsive layouts for desktop and mobile devices.

## Limitations

- An active backend connection is required for prediction and calculation services.
- Electricity forecasts are estimates based on historical data.
- Authentication uses LocalStorage for demonstration purposes and is not intended for production use.

## Future Improvements

- Secure user authentication
- Cloud database integration
- Real-time smart meter integration
- Electricity consumption notifications
- Production cloud deployment

## Academic Project

**Module:** Applied Machine Learning

**Degree:** BSc (Hons) Software Engineering

**Year:** 2026

---

SmartEnergy AI – Predict, Plan and Save Energy.
