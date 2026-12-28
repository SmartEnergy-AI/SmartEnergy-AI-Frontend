import { useState, useEffect } from "react";
import "./ConsumptionHistory.css";

import {
  Zap,
  CalendarDays,
  TrendingUp,
  TrendingDown,
  Download,
  Trash2,
  Database,
  User,
  History,
  CheckCircle2,
  X
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import historicalData from "../assets/historical_data.json";

import {
  getPersonalConsumption,
  getPredictionHistory,
  deletePredictionRecord,
  clearPredictionHistory,
  clearPersonalConsumption
} from "../services/storage";

function ConsumptionHistory() {

  const [period, setPeriod] = useState(30);

  const [source, setSource] = useState("historical");

  const [predictionPeriod, setPredictionPeriod] =
    useState("all");

  const [personalData, setPersonalData] =
    useState(getPersonalConsumption);

  const [predictionHistory, setPredictionHistory] =
    useState(getPredictionHistory);

  // Success notification

  const [notification, setNotification] = useState(null);

  function showSuccess(title, message) {
    setNotification({
      title,
      message,
      id: Date.now()
    });
  }

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3000);

    return () => clearTimeout(timer);

  }, [notification]);

  // Select consumption data source

  const selectedData =
    source === "personal"
      ? personalData
      : historicalData;

  const sortedData = [...selectedData]
    .filter(
      (item) =>
        item.date &&
        Number.isFinite(Number(item.consumption))
    )
    .map((item) => ({
      ...item,
      consumption: Number(item.consumption)
    }))
    .sort(
      (a, b) => a.date.localeCompare(b.date)
    );

  // Filter consumption by selected period

  const latestDate = new Date(
    sortedData[sortedData.length - 1]?.date
  );

  const startDate = new Date(latestDate);

  startDate.setUTCDate(
    startDate.getUTCDate() - period + 1
  );

  const filteredData = sortedData.filter(
    (item) => new Date(item.date) >= startDate
  );

  // Calculate consumption statistics

  const values = filteredData.map(
    (item) => item.consumption
  );

  const total = values.reduce(
    (sum, value) => sum + value,
    0
  );

  const average = values.length
    ? total / values.length
    : 0;

  const highest = values.length
    ? Math.max(...values)
    : 0;

  const lowest = values.length
    ? Math.min(...values)
    : 0;

  // Filter prediction history

  const filteredPredictions =
    predictionHistory.filter(
      (item) =>
        predictionPeriod === "all" ||
        item.prediction_days ===
          Number(predictionPeriod)
    );

  // Format money

  const money = (value) =>
    Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // Download CSV file

  function createCSV(content, filename) {

    const blob = new Blob(
      [content],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    showSuccess(
      "Download Started",
      "Your CSV file is ready to download."
    );
  }

  // Download consumption records

  function downloadCSV() {

    const headers = "Date,Consumption_kWh\n";

    const rows = filteredData.map(
      (item) =>
        `${item.date},${item.consumption}`
    ).join("\n");

    createCSV(
      headers + rows,
      `${source}_consumption_${period}_days.csv`
    );
  }

  // Download prediction records

  function downloadPredictionCSV() {

    const headers =
      "Created_At,Last_Recorded_Date," +
      "Prediction_Days,Total_kWh," +
      "Average_Daily_kWh,Estimated_Bill_LKR\n";

    const rows = filteredPredictions.map(
      (item) => [

        item.created_at,

        item.last_date,

        item.prediction_days,

        Number(
          item.total_consumption
        ).toFixed(2),

        Number(
          item.average_daily_kwh
        ).toFixed(2),

        item.estimated_bill ?? ""

      ].join(",")
    ).join("\n");

    createCSV(
      headers + rows,
      "prediction_history.csv"
    );
  }

  // Delete individual prediction

  function handleDeletePrediction(id) {

    if (!window.confirm(
      "Delete this prediction history record?"
    )) {
      return;
    }

    deletePredictionRecord(id);

    const updatedHistory = getPredictionHistory();

    setPredictionHistory(updatedHistory);

    if (!updatedHistory.some((item) => item.id === id)) {
      showSuccess(
        "Successfully Deleted",
        "Prediction record deleted successfully."
      );
    }
  }

  // Clear prediction history

  function handleClearPredictions() {

    if (!window.confirm(
      "Delete all saved prediction history records?"
    )) {
      return;
    }

    clearPredictionHistory();

    const updatedHistory = getPredictionHistory();

    setPredictionHistory(updatedHistory);

    if (updatedHistory.length === 0) {
      showSuccess(
        "History Cleared",
        "Prediction history cleared successfully."
      );
    }
  }

  // Clear personal consumption

  function handleClearConsumption() {

    if (!window.confirm(
      "Delete all personal consumption records?"
    )) {
      return;
    }

    clearPersonalConsumption();

    const updatedData = getPersonalConsumption();

    setPersonalData(updatedData);

    if (updatedData.length === 0) {
      showSuccess(
        "Records Cleared",
        "Personal consumption records cleared successfully."
      );
    }
  }

  return (

    <div className="history-page premium-history">

      {/* Success popup notification */}

      {notification && (

        <div
          key={notification.id}
          className="history-success-toast"
          role="status"
          aria-live="polite"
        >

          <div className="history-toast-body">

            <div className="history-toast-icon">
              <CheckCircle2 size={25} />
            </div>

            <div className="history-toast-content">

              <h4>{notification.title}</h4>

              <p>{notification.message}</p>

            </div>

            <button
              type="button"
              className="history-toast-close"
              onClick={() => setNotification(null)}
              aria-label="Close notification"
            >

              <X size={18} />

            </button>

          </div>

          <div className="history-toast-progress" />

        </div>

      )}

      {/* Page heading */}

      <div className="smart-page-heading">

        <div className="smart-page-heading-text">

          <h1>Consumption History</h1>

          <p>
            Monitor your electricity consumption
            and previous prediction records.
          </p>

        </div>

        <div
          className="page-leaf-icon"
          aria-hidden="true"
        >

          <History size={22} />

        </div>

      </div>

      {/* Hero section */}

      <section className="history-hero">

        <div>

          <span>SMART ENERGY TRACKING</span>

          <h2>Understand your energy habits.</h2>

          <p>Track. Compare. Improve.</p>

          <p>
            Review your electricity usage
            and previous forecasts.
          </p>

        </div>

        <div
          className="history-hero-icon"
          aria-hidden="true"
        >

          <History size={64} />

        </div>

      </section>

      {/* Data source selection */}

      <div className="history-tabs">

        <button
          type="button"
          className={
            source === "historical"
              ? "history-tab active"
              : "history-tab"
          }
          onClick={() => setSource("historical")}
        >

          <Database size={18} />

          Historical Dataset

        </button>

        <button
          type="button"
          className={
            source === "personal"
              ? "history-tab active"
              : "history-tab"
          }
          onClick={() => setSource("personal")}
        >

          <User size={18} />

          Personal Consumption

        </button>

        <button
          type="button"
          className={
            source === "predictions"
              ? "history-tab active"
              : "history-tab"
          }
          onClick={() => setSource("predictions")}
        >

          <History size={18} />

          Prediction History

        </button>

      </div>

      {/* Consumption history sections */}

      {source !== "predictions" && (

        <>

          <div className="demo-notice">

            {source === "historical"
              ? "Historical household dataset. This is not live electricity meter data."
              : "Personal electricity consumption records collected from your previous prediction inputs."}

          </div>

          {/* Consumption period filter */}

          <div className="content-card history-filter">

            <h3>Consumption Period</h3>

            <select
              className="history-select"
              value={period}
              onChange={(e) =>
                setPeriod(Number(e.target.value))
              }
            >

              <option value={7}>
                Last 7 Days
              </option>

              <option value={30}>
                Last 30 Days
              </option>

              <option value={90}>
                Last 90 Days
              </option>

            </select>

          </div>

          {filteredData.length === 0 ? (

            <div className="content-card history-empty">

              <Database size={40} />

              <h2>No Consumption Records</h2>

              <p>
                Generate a prediction using your
                previous seven days of electricity
                consumption to save personal records.
              </p>

            </div>

          ) : (

            <>

              {/* Consumption statistics */}

              <div className="stats-grid">

                <div className="stat-card">

                  <div className="stat-icon">
                    <Zap size={24} />
                  </div>

                  <p>Total Consumption</p>

                  <h2>{total.toFixed(2)} kWh</h2>

                </div>

                <div className="stat-card">

                  <div className="stat-icon">
                    <CalendarDays size={24} />
                  </div>

                  <p>Average Daily Usage</p>

                  <h2>{average.toFixed(2)} kWh</h2>

                </div>

                <div className="stat-card">

                  <div className="stat-icon">
                    <TrendingUp size={24} />
                  </div>

                  <p>Highest Daily Usage</p>

                  <h2>{highest.toFixed(2)} kWh</h2>

                </div>

                <div className="stat-card">

                  <div className="stat-icon">
                    <TrendingDown size={24} />
                  </div>

                  <p>Lowest Daily Usage</p>

                  <h2>{lowest.toFixed(2)} kWh</h2>

                </div>

              </div>

              {/* Consumption chart */}

              <div className="content-card">

                <h2>

                  {source === "personal"
                    ? "Personal Electricity Consumption"
                    : "Historical Electricity Consumption"}

                </h2>

                <p>
                  Electricity usage over the selected
                  period. Available records:{" "}
                  {filteredData.length}/{period}
                </p>

                <ResponsiveContainer
                  width="100%"
                  height={320}
                >

                  <AreaChart data={filteredData}>

                    <defs>

                      <linearGradient
                        id="historyUsageGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >

                        <stop
                          offset="0%"
                          stopColor="#34d399"
                          stopOpacity={0.45}
                        />

                        <stop
                          offset="100%"
                          stopColor="#34d399"
                          stopOpacity={0.05}
                        />

                      </linearGradient>

                    </defs>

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
                      tickFormatter={(value) =>
                        `${value} kWh`
                      }
                      width={75}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `${Number(value).toFixed(2)} kWh`,
                        "Consumption"
                      ]}
                    />

                    <Area
                      type="linear"
                      dataKey="consumption"
                      stroke="#23865c"
                      fill="url(#historyUsageGradient)"
                      strokeWidth={2.5}
                    />

                  </AreaChart>

                </ResponsiveContainer>

              </div>

              {/* Consumption records table */}

              <div className="content-card">

                <div className="history-table-header">

                  <h2>Consumption Records</h2>

                  <div className="history-actions">

                    <button
                      type="button"
                      className="download-button"
                      onClick={downloadCSV}
                    >

                      <Download size={18} />

                      Download CSV

                    </button>

                    {source === "personal" && (

                      <button
                        type="button"
                        className="history-delete-button"
                        onClick={handleClearConsumption}
                      >

                        <Trash2 size={18} />

                        Clear Records

                      </button>

                    )}

                  </div>

                </div>

                <div className="table-wrapper history-table">

                  <table className="performance-table">

                    <thead>

                      <tr>

                        <th>Date</th>

                        <th>Consumption (kWh)</th>

                      </tr>

                    </thead>

                    <tbody>

                      {[...filteredData]
                        .reverse()
                        .map((item) => (

                          <tr key={item.date}>

                            <td>{item.date}</td>

                            <td>

                              {item.consumption.toFixed(2)}
                              {" "}kWh

                            </td>

                          </tr>

                        ))}

                    </tbody>

                  </table>

                </div>

              </div>

            </>

          )}

        </>

      )}

      {/* Prediction history section */}

      {source === "predictions" && (

        <>

          <div className="demo-notice">

            These are previously generated electricity
            forecasts, not actual electricity meter readings.

          </div>

          {/* Prediction period filter */}

          <div className="content-card history-filter">

            <h3>Prediction Period</h3>

            <select
              className="history-select"
              value={predictionPeriod}
              onChange={(e) =>
                setPredictionPeriod(e.target.value)
              }
            >

              <option value="all">
                All Predictions
              </option>

              <option value="1">
                1-Day Predictions
              </option>

              <option value="7">
                7-Day Predictions
              </option>

              <option value="30">
                30-Day Predictions
              </option>

            </select>

          </div>

          {/* Prediction statistics */}

          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-icon">
                <History size={24} />
              </div>

              <p>Total Saved Predictions</p>

              <h2>{predictionHistory.length}</h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <CalendarDays size={24} />
              </div>

              <p>Monthly Predictions</p>

              <h2>

                {predictionHistory.filter(
                  (item) =>
                    item.prediction_days === 30
                ).length}

              </h2>

            </div>

          </div>

          {/* Prediction records table */}

          <div className="content-card">

            <div className="history-table-header">

              <h2>Prediction Records</h2>

              <div className="history-actions">

                <button
                  type="button"
                  className="download-button"
                  onClick={downloadPredictionCSV}
                  disabled={!filteredPredictions.length}
                >

                  <Download size={18} />

                  Download CSV

                </button>

                <button
                  type="button"
                  className="history-delete-button"
                  onClick={handleClearPredictions}
                  disabled={!predictionHistory.length}
                >

                  <Trash2 size={18} />

                  Clear History

                </button>

              </div>

            </div>

            {filteredPredictions.length === 0 ? (

              <div className="history-empty">

                <History size={40} />

                <h3>No Prediction Records</h3>

                <p>
                  No saved predictions are available
                  for the selected period.
                </p>

              </div>

            ) : (

              <div className="table-wrapper history-table">

                <table className="performance-table prediction-history-table">

                  <thead>

                    <tr>

                      <th>Generated Date</th>

                      <th>Last Recorded Date</th>

                      <th>Period</th>

                      <th>Predicted Usage</th>

                      <th>Estimated Bill</th>

                      <th>Action</th>

                    </tr>

                  </thead>

                  <tbody>

                    {filteredPredictions.map(
                      (item) => (

                        <tr key={item.id}>

                          <td>

                            {new Date(
                              item.created_at
                            ).toLocaleString("en-LK")}

                          </td>

                          <td>{item.last_date}</td>

                          <td>

                            <span className="history-period-tag">

                              {item.prediction_days}
                              {item.prediction_days === 1
                                ? " Day"
                                : " Days"}

                            </span>

                          </td>

                          <td>

                            {Number(
                              item.total_consumption
                            ).toFixed(2)} kWh

                          </td>

                          <td>

                            {item.estimated_bill != null
                              ? `Rs. ${money(item.estimated_bill)}`
                              : "Not applicable"}

                          </td>

                          <td>

                            <button
                              type="button"
                              className="history-icon-delete"
                              onClick={() =>
                                handleDeletePrediction(
                                  item.id
                                )
                              }
                              title="Delete prediction"
                              aria-label="Delete prediction"
                            >

                              <Trash2 size={18} />

                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </>

      )}

    </div>

  );

}

export default ConsumptionHistory;