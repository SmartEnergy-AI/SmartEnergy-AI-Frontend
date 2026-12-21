
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Zap,
  TrendingUp,
  Wallet,
  Activity,
  AlertTriangle,
  CalendarDays,
  Calculator,
  Target,
  Lightbulb,
  Info,
  Leaf,
} from "lucide-react";

import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import * as storage from "../services/storage";

import "./Dashboard.css";
import "./DashboardEnhancements.css";
import "./PremiumDashboard.css";

const forecastOf = (data) =>
  Array.isArray(data?.result?.forecast)
    ? data.result.forecast
    : [];

const totalOf = (forecast) =>
  forecast.reduce(
    (sum, item) => sum + Number(item.consumption),
    0
  );

const units = (value) =>
  Number.isFinite(value)
    ? `${value.toFixed(2)} kWh`
    : "Not available";

const money = (value) =>
  value == null || !Number.isFinite(Number(value))
    ? "Not available"
    : `Rs. ${Number(value).toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

// Read saved prediction data

function readDashboardData() {
  const latest = storage.getLatestPrediction();

  const getter =
    storage.getLatestMonthlyPrediction ||
    storage.getLatest30DayPrediction;

  const monthly =
    forecastOf(latest).length === 30
      ? latest
      : getter?.();

  return {
    latest,
    monthly:
      forecastOf(monthly).length === 30
        ? monthly
        : null,
  };
}

// Convert technical reliability messages
// into user-friendly messages

function getReliabilityMessage(reliability) {
  if (!reliability) return null;

  const status = String(
    reliability.status || ""
  ).toLowerCase();

  if (
    status.includes("outside") ||
    status.includes("out of") ||
    status.includes("extrapolation")
  ) {
    return {
      title: "Prediction May Be Less Accurate",
      message:
        "Your recent electricity usage is outside the range used to test this system. Use this prediction as a general guide rather than an exact estimate.",
      warning: true,
    };
  }

  if (
    status.includes("limited") ||
    status.includes("low")
  ) {
    return {
      title: "Use This Prediction with Caution",
      message:
        "The system has been tested with fewer households or usage patterns similar to yours. Your actual electricity usage may differ from this prediction.",
      warning: true,
    };
  }

  if (
    status.includes("reliable") &&
    !status.includes("unreliable") &&
    !status.includes("not reliable") &&
    !status.includes("less reliable")
  ) {
    return {
      title: "Prediction Available",
      message:
        "Use this prediction to help plan your electricity consumption. Remember that actual usage and costs may still differ.",
      warning: false,
    };
  }

  return {
    title: "Important Prediction Information",
    message:
      reliability.message ||
      "Use this forecast as an estimate when planning your electricity usage.",
    warning: true,
  };
}

// Reusable prediction information component

function PredictionInformation({
  reliability,
  heading,
  monthly = false,
}) {
  const information =
    getReliabilityMessage(reliability);

  if (!information) return null;

  const Icon = information.warning
    ? AlertTriangle
    : Info;

  return (
    <div
      className={
        information.warning
          ? "dashboard-reliability"
          : "dashboard-prediction-information"
      }
    >
      <Icon size={24} />

      <div>
        <h3>{heading}</h3>

        <strong>{information.title}</strong>

        <p>{information.message}</p>

        {monthly && (
          <p>
            Monthly forecasts may become less
            accurate over longer prediction periods.
          </p>
        )}
      </div>
    </div>
  );
}

function Dashboard() {
  const [{ latest, monthly }] =
    useState(readDashboardData);

  const savedData = latest || monthly;

  const result = savedData?.result;

  const forecast = forecastOf(savedData);

  const inputValues =
    savedData?.input_consumption || [];

  const previousTotal = inputValues.reduce(
    (sum, value) => sum + Number(value),
    0
  );

  const actualAverage = inputValues.length
    ? previousTotal / inputValues.length
    : null;

  const predictedAverage = forecast.length
    ? totalOf(forecast) / forecast.length
    : null;

  const change =
    actualAverage > 0 &&
    Number.isFinite(predictedAverage)
      ? ((predictedAverage - actualAverage) /
          actualAverage) *
        100
      : null;

  const monthlyTotal = monthly
    ? totalOf(forecastOf(monthly))
    : null;

  const historicalData = inputValues.map(
    (value, index) => {
      const date = new Date(
        savedData.last_date + "T12:00:00"
      );

      date.setDate(
        date.getDate() -
          (inputValues.length - 1 - index)
      );

      return {
        date: date.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
        }),
        consumption: Number(value),
      };
    }
  );

  const comparison = [
    {
      name: "Recent actual",
      consumption: actualAverage,
    },
    {
      name: "Predicted",
      consumption: predictedAverage,
    },
  ];

  return (
    <div className="energy-dashboard">
      <div className="overview-header"><div><h1>Energy Overview</h1><p>Manage your home energy smarter.</p></div><span className="overview-leaf"><Leaf size={22}/></span></div>
      <section className="energy-hero">
        <div className="energy-hero-content"><span className="hero-eyebrow">SMART ENERGY MANAGEMENT</span><h2>Take control of your electricity usage.</h2><p>Predict. Plan. Save.</p><Link to="/prediction" className="hero-prediction-button">Generate Prediction</Link></div>
        <svg className="energy-hero-art" viewBox="0 0 120 130" aria-hidden="true"><circle cx="60" cy="65" r="53" fill="#ffffff" opacity=".08"/><path d="M19 61 L60 23 L101 61 V115 H19 Z" fill="#d1fae5" stroke="#86efac" strokeWidth="3"/><path d="M10 62 L60 14 L110 62" fill="none" stroke="#86efac" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/><path d="M65 40 L43 70 H58 L51 90 L79 59 H63 Z" fill="#16845b"/><rect x="50" y="91" width="20" height="24" rx="3" fill="#16845b"/><path d="M12 25 L5 16 M96 18 L102 8 M110 35 L118 31" stroke="#86efac" strokeWidth="3" strokeLinecap="round"/></svg>
      </section>

      {!savedData || !forecast.length ? (
        <div className="dashboard-empty">
          <Zap size={48} />

          <h2>Welcome to SmartEnergy AI</h2>

          <p>
            Enter your previous 7 days of electricity
            consumption to generate your first
            energy forecast.
          </p>

          <Link
            to="/prediction"
            className="dashboard-button"
          >
            Generate First Prediction
          </Link>
        </div>
      ) : (
        <>
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <Zap />

              <p>Recent 7-Day Usage</p>

              <h2>
                {units(
                  inputValues.length
                    ? previousTotal
                    : null
                )}
              </h2>
            </div>

            <div className="dashboard-card">
              <TrendingUp />

              <p>Monthly Forecast</p>

              <h2>{units(monthlyTotal)}</h2>
            </div>

            <div className="dashboard-card">
              <Wallet />

              <p>Estimated Monthly Bill</p>

              <h2>
                {money(
                  monthly?.result?.estimated_bill
                )}
              </h2>
            </div>

            <div className="dashboard-card">
              <Activity />

              <p>
                Predicted Daily Average
                ({forecast.length}-day forecast)
              </p>

              <h2>{units(predictedAverage)}</h2>
            </div>
          </div>

          <div className="dashboard-panel">
            <h2>
              Electricity Consumption
            </h2>

            <p>
              Latest forecast for {forecast.length}{" "}
              days after {savedData.last_date}.
            </p>

            <ResponsiveContainer
              width="100%"
              height={250}
            >
              <AreaChart data={forecast}>
                <defs><linearGradient id="overviewEnergyFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399" stopOpacity={0.38}/><stop offset="100%" stopColor="#34d399" stopOpacity={0.08}/></linearGradient></defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="date"
                  tickFormatter={(date) =>
                    String(date).slice(5)
                  }
                />

                <YAxis unit=" kWh" />

                <Tooltip
                  formatter={(v) => [
                    units(Number(v)),
                    "Predicted Consumption",
                  ]}
                />

                <Area
                  type="monotone"
                  dataKey="consumption"
                  stroke="#217e59"
                  strokeWidth={3}
                  fill="url(#overviewEnergyFill)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="dashboard-status">
            <CalendarDays size={20} />

            <span>
              Last prediction:{" "}
              {new Date(
                savedData.created_at
              ).toLocaleString("en-LK")}{" "}
              ({forecast.length} days)
            </span>
          </div>

          <div className="dashboard-monthly-note">
            {monthly ? (
              <>
                Monthly figures are from the saved
                30-day forecast based on readings
                ending {monthly.last_date}.{" "}

                {monthly !== savedData &&
                  "These figures may be older than your latest prediction."}
              </>
            ) : (
              <>
                Generate a 30-day prediction to view
                monthly consumption and bill estimates.{" "}

                <Link to="/prediction">
                  Generate prediction
                </Link>
              </>
            )}
          </div>

          {/* User-friendly prediction information */}

          <PredictionInformation
            reliability={result?.reliability}
            heading="About Your Latest Prediction"
            monthly={forecast.length === 30}
          />

          {monthly && monthly !== savedData && (
            <PredictionInformation
              reliability={
                monthly.result?.reliability
              }
              heading="About Your Monthly Estimate"
              monthly={true}
            />
          )}

          <div className="dashboard-panel">
            <h2>Daily Consumption Comparison</h2>

            <p>
              Compare the input readings with the
              latest {forecast.length}-day forecast.
            </p>

            <div className="dashboard-comparison">
              <div>
                <span>Recent Daily Average</span>

                <strong>
                  {units(actualAverage)}
                </strong>
              </div>

              <div>
                <span>Predicted Daily Average</span>

                <strong>
                  {units(predictedAverage)}
                </strong>
              </div>
            </div>

            <ResponsiveContainer
              width="100%"
              height={210}
            >
              <BarChart
                data={comparison}
                layout="vertical"
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  type="number"
                  unit=" kWh"
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={100}
                />

                <Tooltip
                  formatter={(v) => [
                    units(Number(v)),
                    "Daily average",
                  ]}
                />

                <Bar
                  dataKey="consumption"
                  fill="#217e59"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>

            <p className="dashboard-change">
              {change == null
                ? "Percentage change is unavailable when recent average usage is zero or missing."
                : `Predicted daily usage ${
                    change > 0
                      ? "increase"
                      : change < 0
                      ? "decrease"
                      : "change"
                  }: ${Math.abs(change).toFixed(2)}%`}
            </p>
          </div>

          <div className="dashboard-panel">
            <h2>
              Recent Electricity Consumption
            </h2>

            <p>
              Your actual electricity consumption
              entered for the latest prediction.
            </p>

            <ResponsiveContainer
              width="100%"
              height={280}
            >
              <BarChart data={historicalData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="date" />

                <YAxis unit=" kWh" />

                <Tooltip
                  formatter={(v) => [
                    units(Number(v)),
                    "Actual Consumption",
                  ]}
                />

                <Bar
                  dataKey="consumption"
                  fill="#217e59"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="dashboard-subtitle">
            Forecasts are estimates. Actual
            electricity consumption and bills
            may differ.
          </p>
        </>
      )}

      <div className="dashboard-panel">
        <h2>Quick Actions</h2>

        <div className="dashboard-actions">
          <Link to="/prediction">
            <TrendingUp size={20} />
            New Prediction
          </Link>

          <Link to="/bill">
            <Calculator size={20} />
            Estimate Electricity Bill
          </Link>

          <Link to="/budget">
            <Target size={20} />
            Plan Energy Budget
          </Link>

          <Link to="/tips">
            <Lightbulb size={20} />
            Energy Saving Tips
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
