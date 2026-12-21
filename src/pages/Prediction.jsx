import { useState } from "react";
import { Link } from "react-router-dom";

import { saveLatestPrediction } from "../services/storage";
import { generatePrediction } from "../services/api";

import {
  Zap,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  Wallet,
  AlertTriangle,
  CheckCircle,
  Activity,
  Lightbulb,
  Target,
  Info,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "./Prediction.css";


function Prediction() {
  const [consumption, setConsumption] = useState(
    Array(7).fill("")
  );

  const [lastDate, setLastDate] = useState("");
  const [days, setDays] = useState(30);

  const [result, setResult] = useState(null);
  const [predictionInput, setPredictionInput] =
    useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [storageWarning, setStorageWarning] =
    useState("");

  const average =
    consumption.reduce(
      (sum, value) => sum + Number(value || 0),
      0
    ) / 7;

  function getTodayDate() {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function updateConsumption(index, value) {
    setConsumption((previous) =>
      previous.map((item, i) =>
        i === index ? value : item
      )
    );
  }

  function getDayDate(index) {
    if (!lastDate) return "";

    const date = new Date(
      lastDate + "T12:00:00"
    );

    date.setDate(
      date.getDate() - (6 - index)
    );

    return date.toLocaleDateString("en-GB");
  }

  function formatMoney(value) {
    return Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function getReliabilityInfo(reliability) {
    const status = String(
      reliability?.status || ""
    ).toLowerCase();

    if (
      status.includes("outside") ||
      status.includes("out of") ||
      status.includes("out-of") ||
      status.includes("out_of") ||
      status.includes("high uncertainty")
    ) {
      return {
        type: "high-risk",
        title: "Higher Prediction Uncertainty",
        message:
          "Your electricity usage may be outside the range evaluated by our forecasting model. Use this prediction only as a general estimate.",
        icon: AlertTriangle,
      };
    }

    if (
      status.includes("limited") ||
      status.includes("low confidence") ||
      status.includes("caution")
    ) {
      return {
        type: "caution",
        title: "Use This Prediction with Caution",
        message:
          "Our model has been tested on fewer households with electricity usage similar to yours. Your actual electricity consumption and bill may differ considerably from this estimate.",
        icon: AlertTriangle,
      };
    }

    if (
      status === "within validated range" ||
      status === "within validation range" ||
      status === "within evaluated range" ||
      status === "adequate validation"
    ) {
      return {
        type: "normal",
        title: "Prediction Available",
        message:
          "Your electricity usage is within the model's evaluated consumption range. However, actual electricity usage may still differ.",
        icon: CheckCircle,
      };
    }

    return {
      type: "information",
      title: "Prediction Reliability Information",
      message:
        reliability?.message ||
        "Prediction reliability has not been confirmed for this result. Use the forecast as an estimate rather than a guaranteed outcome.",
      icon: Info,
    };
  }

  async function handlePrediction(event) {
    event.preventDefault();

    setError("");
    setResult(null);
    setPredictionInput(null);
    setStorageWarning("");

    if (!lastDate) {
      setError(
        "Please select the last recorded date."
      );
      return;
    }

    if (lastDate > getTodayDate()) {
      setError(
        "The last recorded date cannot be in the future."
      );
      return;
    }

    if (
      consumption.some(
        (value) =>
          value.trim() === "" ||
          !Number.isFinite(Number(value)) ||
          Number(value) < 0
      )
    ) {
      setError(
        "Please enter valid consumption values for all 7 days."
      );
      return;
    }

    const inputValues = consumption.map(Number);

    try {
      setLoading(true);

      const response = await generatePrediction(
        inputValues,
        lastDate,
        days
      );

      if (
        !Array.isArray(response?.forecast) ||
        response.forecast.length !== days ||
        response.forecast.some(
          (item) =>
            item.consumption == null ||
            item.consumption === "" ||
            !Number.isFinite(
              Number(item.consumption)
            ) ||
            Number(item.consumption) < 0
        )
      ) {
        throw new Error(
          "The server returned an invalid prediction. Please try again."
        );
      }

      setPredictionInput({
        consumption: inputValues,
        lastDate: lastDate,
        days: days,
      });

      setResult(response);

      const saved = saveLatestPrediction({
        input_consumption: inputValues,
        last_date: lastDate,
        prediction_days: days,
        result: response,
        created_at: new Date().toISOString(),
      });

      if (saved === false) {
        setStorageWarning(
          "Your prediction was generated, but it could not be saved to your browser."
        );
      }
    } catch (err) {
      setError(
        err.message ||
        "Unable to generate prediction."
      );
    } finally {
      setLoading(false);
    }
  }

  const forecast = result?.forecast || [];

  const totalConsumption = forecast.reduce(
    (sum, item) =>
      sum + Number(item.consumption),
    0
  );

  const actualTotal =
    predictionInput?.consumption.reduce(
      (sum, value) => sum + value,
      0
    ) || 0;

  const actualAverage = actualTotal / 7;

  const predictedAverage =
    forecast.length > 0
      ? totalConsumption / forecast.length
      : 0;

  const dailyDifference =
    predictedAverage - actualAverage;

  const percentageChange =
    actualAverage > 0
      ? (dailyDifference / actualAverage) * 100
      : null;

  const comparisonMaximum = Math.max(
    actualAverage,
    predictedAverage,
    0.01
  );

  const reliabilityInfo = getReliabilityInfo(
    result?.reliability
  );

  const ReliabilityIcon = reliabilityInfo.icon;

  function getUsageMessage() {
    if (actualAverage === 0) {
      return "Your previous electricity usage was zero. A percentage comparison is not available. Check whether your recorded readings are correct.";
    }

    if (percentageChange > 20) {
      return "Your forecast suggests noticeably higher daily electricity usage. Review unnecessary appliance usage and monitor your daily consumption.";
    }

    if (percentageChange > 5) {
      return "Your predicted electricity usage is slightly higher than your recent daily average. Monitor your consumption to manage future electricity costs.";
    }

    if (percentageChange < -5) {
      return "Your predicted daily electricity usage is lower than your recent average. Continue following energy-efficient practices.";
    }

    return "Your predicted daily electricity usage is close to your recent average. Continue monitoring your consumption.";
  }

  return (
    <div className="prediction-page">

      <div className="smart-page-heading">
        <div className="smart-page-heading-text">
          <h1>Energy Prediction</h1>

      <p className="prediction-subtitle">
        Estimate your future electricity usage
        and plan your household electricity expenses.
      </p>
        </div>
        <div className="page-leaf-icon" aria-hidden="true">
          <TrendingUp size={22} />
        </div>
      </div>

      <section className="prediction-hero">
        <div><span>SMART ENERGY FORECASTING</span><h2>Plan your energy usage ahead.</h2><p>Predict. Plan. Save.</p></div>
        <svg viewBox="0 0 120 100" aria-hidden="true"><rect x="5" y="5" width="110" height="90" rx="20" fill="#ffffff" opacity=".08"/><g fill="#86efac"><rect x="20" y="65" width="14" height="20" rx="4"/><rect x="42" y="49" width="14" height="36" rx="4"/><rect x="64" y="56" width="14" height="29" rx="4"/><rect x="86" y="27" width="14" height="58" rx="4"/></g><path d="M20 48 L47 28 L67 36 L99 10 M82 10 H99 V27" fill="none" stroke="#dcfce7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </section>
      <form
        className="prediction-panel"
        onSubmit={handlePrediction}
      >

        <h2>Generate New Prediction</h2>

        <p className="prediction-description">
          Enter your electricity consumption for
          the previous 7 consecutive days.
        </p>

        <div className="prediction-field">

          <label htmlFor="prediction-date">Last Recorded Date</label>

          <input
            id="prediction-date"
            type="date"
            value={lastDate}
            max={getTodayDate()}
            disabled={loading}
            onChange={(event) =>
              setLastDate(event.target.value)
            }
            required
          />

        </div>
        

        <h3>Daily Electricity Consumption</h3>

        <div className="daily-input-list">

          {consumption.map((value, index) => (

            <div
              className="daily-input-row"
              key={index}
            >

              <div>

                <label htmlFor={`prediction-day-${index}`}>Day {index + 1}</label>

                <span className="input-date">
                  {getDayDate(index)}
                </span>

              </div>

              <input
                id={`prediction-day-${index}`}
                type="number"
                min="0"
                step="any"
                placeholder="0.00"
                value={value}
                required
                disabled={loading}
                onChange={(event) =>
                  updateConsumption(
                    index,
                    event.target.value
                  )
                }
              />

              <span>kWh</span>

            </div>

          ))}

        </div>

        <div className="input-average">

          <span>Previous 7-Day Average</span>

          <strong>
            {average.toFixed(2)} kWh
          </strong>

        </div>

        <h3>Prediction Period</h3>

        <div className="prediction-period">

          {[1, 7, 30].map((period) => (

            <button
              type="button"
              key={period}
              className={
                days === period ? "selected" : ""
              }
              aria-pressed={days === period}
              disabled={loading}
              onClick={() => setDays(period)}
            >

              <CalendarDays size={20} />
              {period}{" "}
              {period === 1 ? "Day" : "Days"}

            </button>

          ))}

        </div>

        <div className="prediction-period-info">

          <Info size={18} />

          <p>

            {days === 1
              ? "Best suited for planning tomorrow's electricity usage."
              : days === 7
              ? "Useful for planning your electricity usage for the upcoming week."
              : "Useful for estimating monthly electricity consumption and planning your electricity budget. Longer forecasts may have greater uncertainty."}

          </p>

        </div>

        {error && (

          <div className="prediction-error">

            <AlertTriangle size={20} />

            {error}

          </div>

        )}

        <button
          className="generate-prediction-button"
          type="submit"
          disabled={loading}
        >

          <Zap size={20} />

          {loading
            ? "Generating Prediction..."
            : "Generate Prediction"}

        </button>

      </form>

      {result && (

        <>

          <div className="prediction-result-heading">

            <h2>Your Prediction Results</h2>

            <p>
              Based on electricity readings ending{" "}
              {predictionInput?.lastDate}.
            </p>

          </div>

          {storageWarning && (

            <div className="prediction-friendly-warning caution">

              <AlertTriangle size={24} />

              <div>

                <h3>Storage Notice</h3>

                <p>{storageWarning}</p>

              </div>

            </div>

          )}

          <div className="prediction-result-grid">

            <div className="prediction-result-card">

              <Zap />

              <p>Predicted Consumption</p>

              <h2>
                {totalConsumption.toFixed(2)} kWh
              </h2>

            </div>

            <div className="prediction-result-card">

              <TrendingUp />

              <p>Predicted Daily Average</p>

              <h2>
                {predictedAverage.toFixed(2)} kWh
              </h2>

            </div>

            <div className="prediction-result-card">

              <CalendarDays />

              <p>Prediction Period</p>

              <h2>
                {forecast.length}{" "}
                {forecast.length === 1
                  ? "Day"
                  : "Days"}
              </h2>

            </div>

            {result.estimated_bill != null &&
              forecast.length === 30 && (

                <div className="prediction-result-card">

                  <Wallet />

                  <p>Estimated 30-Day Bill</p>

                  <h2>
                    Rs.{" "}
                    {formatMoney(
                      result.estimated_bill
                    )}
                  </h2>

                </div>

              )}

          </div>

          <div
            className={
              `prediction-friendly-warning ${reliabilityInfo.type}`
            }
          >

            <ReliabilityIcon size={26} />

            <div>

              <h3>{reliabilityInfo.title}</h3>

              <p>{reliabilityInfo.message}</p>

              {forecast.length === 30 && (

                <p className="prediction-extra-note">
                  Monthly forecasts may have greater
                  uncertainty because prediction errors
                  can accumulate over time.
                </p>

              )}

            </div>

          </div>

          <div className="prediction-panel">

            <h2>Daily Consumption Comparison</h2>

            <p className="prediction-description">
              Compare your recent daily electricity
              usage with your predicted daily usage.
            </p>

            <div className="prediction-comparison-grid">

              <div className="prediction-comparison-card">

                <Activity size={24} />

                <p>Recent Daily Average</p>

                <h2>
                  {actualAverage.toFixed(2)} kWh
                </h2>

              </div>

              <div className="prediction-comparison-card">

                <TrendingUp size={24} />

                <p>Predicted Daily Average</p>

                <h2>
                  {predictedAverage.toFixed(2)} kWh
                </h2>

              </div>

            </div>

            <div className="prediction-comparison-bars">

              <div className="prediction-bar-label">

                <span>Recent Daily Usage</span>

                <strong>
                  {actualAverage.toFixed(2)} kWh
                </strong>

              </div>

              <div className="prediction-bar-track">

                <div
                  className="prediction-bar actual"
                  style={{
                    width: `${
                      (actualAverage /
                        comparisonMaximum) *
                      100
                    }%`,
                  }}
                />

              </div>

              <div className="prediction-bar-label">

                <span>Predicted Daily Usage</span>

                <strong>
                  {predictedAverage.toFixed(2)} kWh
                </strong>

              </div>

              <div className="prediction-bar-track">

                <div
                  className="prediction-bar forecast"
                  style={{
                    width: `${
                      (predictedAverage /
                        comparisonMaximum) *
                      100
                    }%`,
                  }}
                />

              </div>

            </div>

            <div className="prediction-change-row">

              <span>Predicted Daily Usage Change</span>

              <strong
                className={
                  percentageChange > 0
                    ? "prediction-increase"
                    : percentageChange < 0
                    ? "prediction-decrease"
                    : ""
                }
              >

                {percentageChange === null
                  ? "Not available"
                  : `${
                      percentageChange > 0
                        ? "+"
                        : ""
                    }${percentageChange.toFixed(2)}%`}

              </strong>

            </div>

            <div className="prediction-usage-message">

              {dailyDifference > 0 ? (
                <TrendingUp size={22} />
              ) : dailyDifference < 0 ? (
                <TrendingDown size={22} />
              ) : (
                <Activity size={22} />
              )}

              <p>{getUsageMessage()}</p>

            </div>

            <p className="prediction-description">
              This comparison represents a predicted
              change, not a confirmed change in your
              actual electricity usage.
            </p>

          </div>

          <div className="prediction-panel">

            <h2>Electricity Consumption Forecast</h2>

            <p className="prediction-description">
              Your estimated electricity consumption
              for the next {forecast.length}{" "}
              {forecast.length === 1 ? "day" : "days"}.
            </p>

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <AreaChart data={forecast}>
                <defs><linearGradient id="predictionFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399" stopOpacity={0.35}/><stop offset="100%" stopColor="#34d399" stopOpacity={0.03}/></linearGradient></defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis
                  dataKey="date"
                  tickFormatter={(date) =>
                    date.slice(5)
                  }
                  tick={{ fontSize: 12 }}
                />

                <YAxis
                  unit=" kWh"
                  width={75}
                  domain={[0, "auto"]}
                />

                <Tooltip
                  formatter={(value) => [
                    `${Number(value).toFixed(2)} kWh`,
                    "Predicted Consumption",
                  ]}
                />

                <Area
                  fill="url(#predictionFill)"
                  type="monotone"
                  dataKey="consumption"
                  stroke="#217e59"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

          {result.bill_details &&
            forecast.length === 30 && (

              <div className="prediction-panel">

                <h2>Electricity Bill Breakdown</h2>

                <div className="bill-summary-row">

                  <span>Energy Charge</span>

                  <strong>
                    Rs.{" "}
                    {formatMoney(
                      result.bill_details.energy_charge
                    )}
                  </strong>

                </div>

                <div className="bill-summary-row">

                  <span>Fixed Charge</span>

                  <strong>
                    Rs.{" "}
                    {formatMoney(
                      result.bill_details.fixed_charge
                    )}
                  </strong>

                </div>

                <div className="bill-summary-row bill-total">

                  <span>Estimated Total Bill</span>

                  <strong>
                    Rs.{" "}
                    {formatMoney(
                      result.estimated_bill
                    )}
                  </strong>

                </div>

                <p className="prediction-description">
                  Tariff effective date:{" "}
                  {
                    result.bill_details
                      .tariff_effective_date
                  }
                </p>

                <div className="prediction-bill-notice">

                  <Info size={22} />

                  <div>

                    <h3>About Your Estimated Bill</h3>

                    <p>
                      This bill is calculated using
                      your predicted electricity
                      consumption and the configured
                      Sri Lankan domestic electricity
                      tariff for a 30-day billing period.
                    </p>

                    <p>
                      Your actual electricity bill may
                      differ due to changes in electricity
                      usage, tariff revisions, billing
                      periods, taxes and other charges.
                    </p>

                  </div>

                </div>

              </div>

            )}

          <div className="prediction-panel">

            <h2>Recommendations for You</h2>

            <p className="prediction-description">
              Practical suggestions based on your
              electricity consumption forecast.
            </p>

            <div className="prediction-recommendations">

              <div className="prediction-recommendation">

                <div className="prediction-recommendation-icon">

                  <Activity size={24} />

                </div>

                <div>

                  <h3>Monitor Daily Electricity Usage</h3>

                  <p>{getUsageMessage()}</p>

                </div>

              </div>

              <div className="prediction-recommendation">

                <div className="prediction-recommendation-icon">

                  <Target size={24} />

                </div>

                <div>

                  <h3>Set an Energy Saving Target</h3>

                  <p>
                    As an example, a 10% reduction
                    from your predicted daily usage
                    would give a target of approximately{" "}
                    <strong>
                      {(predictedAverage * 0.9).toFixed(2)} kWh
                    </strong>{" "}
                    per day. Choose a target that suits
                    your household's essential needs.
                  </p>

                </div>

              </div>

              {forecast.length === 30 &&
                result.estimated_bill != null && (

                  <div className="prediction-recommendation">

                    <div className="prediction-recommendation-icon">

                      <Wallet size={24} />

                    </div>

                    <div>

                      <h3>Plan Your Monthly Budget</h3>

                      <p>
                        Your estimated 30-day electricity
                        bill is Rs.{" "}
                        <strong>
                          {formatMoney(
                            result.estimated_bill
                          )}
                        </strong>
                        . Use the Energy Budget Planner
                        to explore consumption targets
                        that fit your budget.
                      </p>

                    </div>

                  </div>

                )}

              <div className="prediction-recommendation">

                <div className="prediction-recommendation-icon">

                  <Lightbulb size={24} />

                </div>

                <div>

                  <h3>Follow Energy-Efficient Practices</h3>

                  <p>
                    Switch off unnecessary lights,
                    reduce standby electricity usage
                    and use energy-efficient appliances
                    whenever possible.
                  </p>

                </div>

              </div>

            </div>

            <div className="prediction-quick-actions">

              <Link to="/budget">

                <Target size={20} />

                Plan Energy Budget

              </Link>

              <Link to="/tips">

                <Lightbulb size={20} />

                View Energy Saving Tips

              </Link>

            </div>

          </div>

          <div className="prediction-panel">

            <h2>Daily Prediction Results</h2>

            <div className="prediction-table-wrapper">

              <table className="prediction-table">

                <thead>

                  <tr>

                    <th>Day</th>

                    <th>Date</th>

                    <th>Consumption (kWh)</th>

                  </tr>

                </thead>

                <tbody>

                  {forecast.map((item, index) => (

                    <tr key={item.date}>

                      <td>{index + 1}</td>

                      <td>{item.date}</td>

                      <td>
                        {Number(
                          item.consumption
                        ).toFixed(2)}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          <p className="prediction-description">
            Predictions are estimates based on historical
            electricity consumption patterns. Actual
            electricity usage and bills may differ.
          </p>

        </>

      )}

    </div>
  );
}

export default Prediction;