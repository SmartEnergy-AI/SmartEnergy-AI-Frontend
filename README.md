# SmartEnergy AI – Frontend

## Project Overview

SmartEnergy AI is an intelligent household electricity consumption forecasting and energy management system designed to help households understand, predict and manage their electricity usage.

The application uses a Household-Relative CatBoost forecasting model to predict future electricity consumption based on the previous seven days of household electricity usage.

The frontend provides a simple, modern and user-friendly interface for electricity forecasting, bill estimation, budget planning and personalized energy-saving recommendations.

## Key Features

### Energy Dashboard

- Electricity consumption overview
- Recent and predicted electricity consumption
- Estimated monthly electricity bills
- Daily consumption comparison
- Interactive electricity consumption charts
- Prediction reliability information
- Quick navigation to important features

### Electricity Consumption Prediction

- Seven consecutive days of electricity consumption as input
- Household-Relative CatBoost forecasting
- One-day, seven-day and thirty-day predictions
- Future electricity consumption visualization
- Predicted daily average consumption
- Estimated monthly electricity bills
- Electricity bill breakdown
- Prediction reliability warnings
- Automatic saving of prediction records

### Electricity Bill Estimator

- Sri Lankan domestic electricity tariff calculations
- Manual electricity consumption input
- Integration with the latest thirty-day prediction
- Energy charge and fixed charge breakdown
- Estimated monthly electricity costs
- Configured tariff information

### Energy Budget Planner

- Monthly electricity budget analysis
- Estimated electricity bill comparison
- Recommended monthly consumption targets
- Recommended daily electricity limits
- Required electricity consumption reduction
- Budget utilization analysis
- Budget-related recommendations and warnings

### Consumption History

- Historical dataset visualization
- Personal electricity consumption history
- Saved prediction history
- Prediction period filtering
- Electricity consumption pattern analysis
- CSV data export
- Individual prediction record deletion
- Clear prediction history functionality
- Record deletion feedback messages

### Prediction Insights

- Household-Relative CatBoost forecasting information
- Daily, weekly and monthly prediction explanations
- Prediction reliability and limitations
- Factors affecting electricity consumption
- Guidance for improving prediction results
- Electricity bill estimation explanations

### Energy Saving Tips

- Personalized household energy analysis
- Actual and predicted consumption comparison
- Energy saving target calculator
- Adjustable electricity reduction targets
- Potential electricity cost savings calculation
- Budget-based energy recommendations
- Personalized energy-saving recommendations
- Practical household electricity-saving tips

### User Account

- Demo user registration and login
- Protected application routes
- User profile management
- Editable monthly budget preferences
- Editable energy-saving targets
- Profile update confirmation
- Logout functionality
- Browser-based account storage

### Responsive User Interface

- Modern green-themed interface
- Responsive desktop and mobile layouts
- Mobile navigation menu
- Interactive charts and visualizations
- User-friendly forms and feedback messages

## Technologies Used

| Technology | Purpose |
| --- | --- |
| React | Frontend development |
| JavaScript | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Vite | Development and build tool |
| React Router | Application navigation |
| Recharts | Interactive data visualization |
| Lucide React | User interface icons |
| LocalStorage | Browser-based data storage |
| REST APIs | Backend communication |

## System Architecture

The React frontend communicates with the Flask backend through REST APIs.

The backend uses a Household-Relative CatBoost forecasting model to estimate future household electricity consumption.

The system also uses Sri Lankan domestic electricity tariff calculations to estimate electricity bills and provide budget-based recommendations.

```text
User
  |
  v
React Frontend
  |
  v
Flask REST API
  |
  +-- Household-Relative CatBoost Model
  |
  +-- Electricity Bill Calculation
  |
  +-- Energy Budget Analysis
  |
  v
Prediction and Energy Management Results
```

## API Integration

| Endpoint | Method | Description |
| --- | --- | --- |
| /api/health | GET | Check backend availability |
| /api/predict | POST | Generate electricity predictions |
| /api/bill | POST | Calculate electricity bills |
| /api/budget | POST | Analyze electricity budgets |
| /api/tariff | GET | Retrieve tariff information |
| /api/model-performance | GET | Retrieve model evaluation information |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- Active SmartEnergy AI backend

### Installation

1. Clone the repository:

```bash
git clone https://github.com/SmartEnergy-AI/SmartEnergy-AI-Frontend.git
```

2. Navigate to the project directory:

```bash
cd SmartEnergy-AI-Frontend
```

3. Install the required dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root.

Configure the active backend URL:

```env
VITE_API_URL=https://your-ngrok-url.ngrok-free.app
```

Replace the example URL with the actual active backend URL.

5. Start the development server:

```bash
npm run dev
```

6. Open the local URL displayed in the terminal.

## Production Build

Generate the production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Backend Repository

The machine learning model, Flask REST API and electricity tariff configuration are available in the backend repository.

[SmartEnergy AI Backend](https://github.com/SmartEnergy-AI/SmartEnergy-AI-Backend)

## Project Organization

[SmartEnergy AI Organization](https://github.com/SmartEnergy-AI)

## Testing

The frontend was tested for:

- User registration and login
- Electricity consumption prediction
- Electricity bill estimation
- Energy budget analysis
- Consumption history management
- Prediction history filtering
- CSV file downloading
- Prediction record deletion
- Energy saving target calculation
- Potential cost savings calculation
- Budget-based recommendations
- Profile updates
- Logout and login functionality
- Mobile responsive layouts
- Production build generation

## Limitations

- An active backend connection is required for prediction and calculation services.
- Electricity predictions are estimates and may differ from actual future consumption.
- Longer forecasting periods may accumulate prediction errors.
- Unusual electricity consumption patterns may affect prediction reliability.
- Estimated electricity bills depend on the configured electricity tariff.
- Authentication uses browser-based LocalStorage for demonstration purposes and is not intended for production use.
- Profile preferences are stored locally and do not automatically update the budget planner or energy saving tools.

## Future Improvements

- Secure production-level user authentication
- Cloud database integration
- User-specific cloud data storage
- Real-time smart meter integration
- Automatic electricity consumption monitoring
- Electricity consumption notifications
- Automatic tariff updates
- Production cloud deployment

## Academic Project

**Module:** Applied Machine Learning

**Degree:** BSc (Hons) Software Engineering

**Year:** 2026

---

**SmartEnergy AI – Predict, Plan and Save Energy.**
