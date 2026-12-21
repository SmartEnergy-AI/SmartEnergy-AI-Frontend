import {
  BrainCircuit,
  Target,
  CalendarDays,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Info,
  Database,
  Activity
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from "recharts";

function TechnicalEvaluation() {

  

  const initialModels = [
    {
      name: "Naive Baseline",
      MAE: 4.8256,
      MSE: 46.0080,
      RMSE: 6.7829,
      R2: 0.2676
    },
    {
      name: "Linear Regression",
      MAE: 4.1846,
      MSE: 32.3850,
      RMSE: 5.6908,
      R2: 0.4845
    },
    {
      name: "Random Forest",
      MAE: 4.0906,
      MSE: 28.2440,
      RMSE: 5.3145,
      R2: 0.5504
    },
    {
      name: "XGBoost",
      MAE: 3.7809,
      MSE: 28.0227,
      RMSE: 5.2936,
      R2: 0.5539
    },
    {
      name: "Tuned XGBoost",
      MAE: 3.9741,
      MSE: 30.1185,
      RMSE: 5.4880,
      R2: 0.5205
    }
  ];

  // Final forecasting model comparison

  const finalModels = [
    {
      name: "Hybrid Model",
      RMSE: 5.0299,
      selected: true
    },
    {
      name: "Linear Regression",
      RMSE: 5.1981,
      selected: false
    },
    {
      name: "Average Forecast",
      RMSE: 5.2417,
      selected: false
    },
    {
      name: "Seasonal Naive",
      RMSE: 6.2700,
      selected: false
    }
  ];

  // Final hybrid model performance by horizon

  const horizonResults = [
    {
      period: "1 Day",
      days: 1,
      RMSE: 3.6213
    },
    {
      period: "7 Days",
      days: 7,
      RMSE: 5.1040
    },
    {
      period: "30 Days",
      days: 30,
      RMSE: 6.3645
    }
  ];

  // Consumption-level validation coverage

  const validationData = [
    {
      level: "Low Consumption",
      windows: 14,
      coverage: "Limited",
      color: "#f59e0b"
    },
    {
      level: "Medium Consumption",
      windows: 11,
      coverage: "Limited",
      color: "#60a5fa"
    },
    {
      level: "High Consumption",
      windows: 533,
      coverage: "Higher representation",
      color: "#23805c"
    }
  ];

  const totalValidationWindows =
    validationData.reduce(
      (sum, item) => sum + item.windows,
      0
    );

  // Final model statistics

  const hybridRMSE = 5.0299;

  const linearRegressionRMSE = 5.1981;

  const improvement =
    (
      (linearRegressionRMSE - hybridRMSE) /
      linearRegressionRMSE
    ) * 100;

  // Monthly total forecasting evaluation

  const monthlyBacktest = {
    windows: 21,
    absoluteError: 93.0372,
    signedError: 84.9444,
    dailyRMSE: 6.3645
  };

  return (

    <div className="performance-page">

      <div className="page-header">

        <h1>Model Performance</h1>

        <p>
          Evaluation, comparison and reliability
          analysis of electricity forecasting models.
        </p>

      </div>

      {/* Final selected model */}

      <div className="performance-selected-model">

        <div className="performance-model-heading">

          <div className="performance-model-icon">
            <BrainCircuit size={30} />
          </div>

          <div>

            <span className="performance-selected-tag">
              Final Selected Model
            </span>

            <h2>Hybrid Forecasting Model</h2>

            <p>
              Linear Regression + Average Forecast
            </p>

          </div>

        </div>

        <div className="performance-weight-bar">

          <div className="performance-lr-weight">
            50% Linear Regression
          </div>

          <div className="performance-average-weight">
            50% Average Forecast
          </div>

        </div>

        <div className="performance-formula">

          Hybrid Forecast = 0.50 × LR Forecast
          + 0.50 × Average Forecast

        </div>

        <p>
          The hybrid model combines two forecasting
          methods to improve overall prediction
          performance across multiple forecasting
          horizons.
        </p>

      </div>

      {/* Main model statistics */}

      <div className="stats-grid">

        <div className="stat-card">

          <div className="stat-icon">
            <Target size={24} />
          </div>

          <p>Overall Mean RMSE</p>

          <h2>{hybridRMSE.toFixed(4)} kWh</h2>

        </div>

        <div className="stat-card">

          <div className="stat-icon">
            <TrendingDown size={24} />
          </div>

          <p>RMSE Improvement over LR</p>

          <h2>{improvement.toFixed(2)}%</h2>

        </div>

        <div className="stat-card">

          <div className="stat-icon">
            <CalendarDays size={24} />
          </div>

          <p>Required Input Period</p>

          <h2>7 Days</h2>

        </div>

        <div className="stat-card">

          <div className="stat-icon">
            <Activity size={24} />
          </div>

          <p>Supported Forecast Horizons</p>

          <h2>1, 7, 30 Days</h2>

        </div>

      </div>

      {/* Final model comparison */}

      <div className="content-card">

        <h2>Final Forecasting Model Comparison</h2>

        <p className="performance-description">

          Comparison of overall mean RMSE across
          the final forecasting methods.

        </p>

        <div className="table-wrapper">

          <table className="performance-table">

            <thead>

              <tr>
                <th>Forecasting Model</th>
                <th>Overall Mean RMSE</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {finalModels.map((model) => (

                <tr
                  key={model.name}
                  className={
                    model.selected
                      ? "performance-selected-row"
                      : ""
                  }
                >

                  <td>{model.name}</td>

                  <td>
                    {model.RMSE.toFixed(4)} kWh
                  </td>

                  <td>

                    {model.selected ? (

                      <span className="performance-success-tag">

                        <CheckCircle size={15} />

                        Selected

                      </span>

                    ) : (

                      <span className="performance-neutral-tag">
                        Compared
                      </span>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <p className="performance-hint">

          Lower RMSE indicates lower forecasting error.

        </p>

      </div>

      {/* Final model comparison chart */}

      <div className="content-card">

        <h2>Final Model RMSE Comparison</h2>

        <p className="performance-description">
          Comparison of forecasting errors.
          Lower values are better.
        </p>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart
            data={finalModels}
            layout="vertical"
            margin={{
              top: 10,
              right: 25,
              bottom: 10,
              left: 10
            }}
          >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              type="number"
              domain={[0, 7]}
              tickFormatter={(value) => `${value}`}
            />

            <YAxis
              type="category"
              dataKey="name"
              width={125}
              tick={{ fontSize: 12 }}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(4)} kWh`,
                "Overall Mean RMSE"
              ]}
            />

            <Bar
              dataKey="RMSE"
              radius={[0, 6, 6, 0]}
              barSize={30}
            >

              {finalModels.map((model) => (

                <Cell
                  key={model.name}
                  fill={
                    model.selected
                      ? "#23805c"
                      : "#94a3b8"
                  }
                />

              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Forecast horizon performance */}

      <div className="content-card">

        <h2>Forecast Horizon Performance</h2>

        <p className="performance-description">

          Hybrid model forecasting performance
          for different prediction periods.

        </p>

        <div className="performance-horizon-grid">

          {horizonResults.map((item) => (

            <div
              className="performance-horizon-card"
              key={item.days}
            >

              <CalendarDays size={24} />

              <p>{item.period} Forecast</p>

              <h3>
                {item.RMSE.toFixed(4)}
              </h3>

              <span>RMSE (kWh)</span>

            </div>

          ))}

        </div>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={horizonResults}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="period" />

            <YAxis
              domain={[0, 8]}
              tickFormatter={(value) => `${value} kWh`}
              width={75}
            />

            <Tooltip
              formatter={(value) => [
                `${Number(value).toFixed(4)} kWh`,
                "RMSE"
              ]}
            />

            <Bar
              dataKey="RMSE"
              fill="#23805c"
              radius={[6, 6, 0, 0]}
              barSize={65}
            />

          </BarChart>

        </ResponsiveContainer>

        <div className="performance-info">

          <Info size={22} />

          <p>

            Forecasting error increases across the
            evaluated prediction horizons. Longer-term
            electricity forecasts should therefore
            be interpreted with greater uncertainty.

          </p>

        </div>

      </div>

      {/* Monthly forecasting evaluation */}

      <div className="content-card">

        <h2>30-Day Forecast Backtesting</h2>

        <p className="performance-description">

          Evaluation of the final hybrid model
          for monthly electricity consumption.

        </p>

        <div className="performance-backtest-grid">

          <div className="performance-metric-card">

            <p>Evaluated Windows</p>

            <h3>{monthlyBacktest.windows}</h3>

          </div>

          <div className="performance-metric-card">

            <p>Daily RMSE</p>

            <h3>
              {monthlyBacktest.dailyRMSE.toFixed(4)} kWh
            </h3>

          </div>

          <div className="performance-metric-card">

            <p>Mean Total Absolute Error</p>

            <h3>
              {monthlyBacktest.absoluteError.toFixed(4)} kWh
            </h3>

          </div>

          <div className="performance-metric-card">

            <p>Mean Total Signed Error</p>

            <h3>
              +{monthlyBacktest.signedError.toFixed(4)} kWh
            </h3>

          </div>

        </div>

        <div className="performance-warning">

          <AlertTriangle size={24} />

          <div>

            <h3>Monthly Forecast Limitation</h3>

            <p>

              The hybrid model has the lowest overall
              mean RMSE among the final compared methods.
              However, it does not achieve the lowest
              30-day total absolute error.

            </p>

            <p>

              The positive mean signed error indicates
              a tendency to overestimate monthly
              consumption in the evaluated windows.

            </p>

            <p>

              Estimated monthly electricity bills may
              therefore differ substantially from
              actual household electricity bills.

            </p>

          </div>

        </div>

      </div>

      {/* Consumption-level validation */}

      <div className="content-card">

        <h2>Household Consumption Validation</h2>

        <p className="performance-description">

          Distribution of validation windows
          across different electricity consumption levels.

        </p>

        <div className="performance-validation-total">

          <Database size={24} />

          <div>

            <p>Total Validation Windows</p>

            <h3>{totalValidationWindows}</h3>

          </div>

        </div>

        {validationData.map((item) => (

          <div
            className="performance-validation-item"
            key={item.level}
          >

            <div className="performance-validation-label">

              <strong>{item.level}</strong>

              <span>

                {item.windows} windows
                {" "}
                (
                {(
                  item.windows /
                  totalValidationWindows * 100
                ).toFixed(2)}
                %)

              </span>

            </div>

            <div className="performance-validation-track">

              <div
                className="performance-validation-fill"
                style={{
                  width:
                    `${item.windows /
                    totalValidationWindows * 100}%`,
                  background: item.color
                }}
              />

            </div>

            <p>{item.coverage}</p>

          </div>

        ))}

        <div className="table-wrapper">

          <table className="performance-table">

            <thead>

              <tr>
                <th>Consumption Level</th>
                <th>Windows</th>
                <th>Percentage</th>
                <th>Validation Coverage</th>
              </tr>

            </thead>

            <tbody>

              {validationData.map((item) => (

                <tr key={item.level}>

                  <td>{item.level}</td>

                  <td>{item.windows}</td>

                  <td>

                    {(
                      item.windows /
                      totalValidationWindows * 100
                    ).toFixed(2)}%

                  </td>

                  <td>{item.coverage}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="performance-warning">

          <AlertTriangle size={24} />

          <div>

            <h3>Limited Validation Coverage</h3>

            <p>

              Most validation windows represent
              high-consumption households.
              Low and medium consumption levels
              have limited validation coverage.

            </p>

            <p>

              Predictions for households with lower
              electricity consumption should be
              interpreted cautiously.

            </p>

            <p>

              Higher data representation does not
              automatically guarantee accurate
              predictions for every household.

            </p>

          </div>

        </div>

      </div>

      {/* Training data context */}

      <div className="content-card">

        <h2>Training Data Characteristics</h2>

        <div className="performance-detail-row">

          <span>Mean 7-Day Input Daily Average</span>

          <strong>26.73 kWh</strong>

        </div>

        <div className="performance-detail-row">

          <span>Minimum 7-Day Input Daily Average</span>

          <strong>4.29 kWh</strong>

        </div>

        <div className="performance-info">

          <Info size={22} />

          <p>

            Household consumption patterns that differ
            substantially from the training data may
            produce less reliable forecasts.

          </p>

        </div>

      </div>

      {/* Initial model evaluation */}

      <div className="performance-section-title">

        <h2>Initial Model Development</h2>

        <p>

          Earlier machine learning experiments
          conducted before final hybrid model selection.

        </p>

      </div>

      <div className="content-card">

        <h2>Initial Model Evaluation Results</h2>

        <p className="performance-description">

          These results belong to an earlier evaluation
          stage and should not be directly compared
          with the final multi-horizon RMSE results.

        </p>

        <div className="table-wrapper">

          <table className="performance-table">

            <thead>

              <tr>

                <th>Model</th>
                <th>MAE</th>
                <th>MSE</th>
                <th>RMSE</th>
                <th>R² Score</th>

              </tr>

            </thead>

            <tbody>

              {initialModels.map((model) => (

                <tr key={model.name}>

                  <td>{model.name}</td>

                  <td>{model.MAE.toFixed(4)}</td>

                  <td>{model.MSE.toFixed(4)}</td>

                  <td>{model.RMSE.toFixed(4)}</td>

                  <td>{model.R2.toFixed(4)}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Initial model chart */}

      <div className="content-card">

        <h2>Initial Model Error Comparison</h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart
            data={initialModels}
            margin={{ bottom: 35 }}
          >

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="name"
              angle={-20}
              textAnchor="end"
              interval={0}
              height={80}
              tick={{ fontSize: 11 }}
            />

            <YAxis />

            <Tooltip
              formatter={(value, name) => [
                `${Number(value).toFixed(4)} kWh`,
                name
              ]}
            />

            <Legend />

            <Bar
              dataKey="MAE"
              fill="#23865c"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="RMSE"
              fill="#60a5fa"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Earlier tuning experiment */}

      <div className="content-card">

        <h2>XGBoost Hyperparameter Tuning</h2>

        <div className="performance-detail-row">

          <span>Original Validation RMSE</span>

          <strong>7.4935 kWh</strong>

        </div>

        <div className="performance-detail-row">

          <span>Tuned Validation RMSE</span>

          <strong>6.9870 kWh</strong>

        </div>

        <p className="performance-description">

          Hyperparameter tuning improved the
          time-series validation RMSE of XGBoost.
          However, subsequent forecasting experiments
          resulted in the selection of the hybrid model
          for the final system.

        </p>

      </div>

      {/* Earlier monthly backtesting */}

      <div className="content-card">

        <h2>Earlier 30-Day Forecast Backtesting</h2>

        <p className="performance-description">

          Results retained from the earlier
          model development stage.

        </p>

        <div className="performance-detail-row">

          <span>Evaluated Windows</span>

          <strong>94</strong>

        </div>

        <div className="performance-detail-row">

          <span>Daily MAE</span>

          <strong>5.76 kWh</strong>

        </div>

        <div className="performance-detail-row">

          <span>Daily RMSE</span>

          <strong>6.80 kWh</strong>

        </div>

        <div className="performance-detail-row">

          <span>Average Total Absolute Error</span>

          <strong>134.97 kWh</strong>

        </div>

        <p className="performance-hint">

          These results use a different evaluation
          setup from the final 21-window backtest.
          Direct improvement claims are not made.

        </p>

      </div>

      {/* Model selection explanation */}

      <div className="content-card">

        <h2>Why the Hybrid Model Was Selected</h2>

        <div className="performance-reason">

          <CheckCircle size={22} />

          <div>

            <h3>Lower Overall Forecasting Error</h3>

            <p>

              The hybrid model achieved an overall
              mean RMSE of 5.0299 kWh, the lowest
              among the final compared methods.

            </p>

          </div>

        </div>

        <div className="performance-reason">

          <CheckCircle size={22} />

          <div>

            <h3>Combined Forecasting Methods</h3>

            <p>

              The model combines Linear Regression
              and Average Forecast using equal weights
              selected during validation.

            </p>

          </div>

        </div>

        <div className="performance-reason">

          <CheckCircle size={22} />

          <div>

            <h3>Reduced User Input Requirement</h3>

            <p>

              Users only need to provide seven days
              of household electricity consumption
              to generate future forecasts.

            </p>

          </div>

        </div>

        <div className="performance-reason">

          <CheckCircle size={22} />

          <div>

            <h3>Multiple Forecasting Horizons</h3>

            <p>

              Supports 1-day, 7-day and 30-day
              electricity consumption forecasts.

            </p>

          </div>

        </div>

      </div>

      {/* Model reliability and limitations */}

      <div className="content-card">

        <h2>Model Reliability and Limitations</h2>

        <div className="performance-limitation">

          <AlertTriangle size={22} />

          <div>

            <h3>Limited Low-Consumption Data</h3>

            <p>

              Low and medium consumption levels
              have relatively few validation windows.

            </p>

          </div>

        </div>

        <div className="performance-limitation">

          <AlertTriangle size={22} />

          <div>

            <h3>Long-Term Forecasting Uncertainty</h3>

            <p>

              Forecasting errors may accumulate
              over longer prediction periods.

            </p>

          </div>

        </div>

        <div className="performance-limitation">

          <AlertTriangle size={22} />

          <div>

            <h3>Monthly Consumption Overestimation</h3>

            <p>

              The final monthly backtest indicates
              a positive average signed error.

            </p>

          </div>

        </div>

        <div className="performance-limitation">

          <AlertTriangle size={22} />

          <div>

            <h3>Limited External Information</h3>

            <p>

              Forecasts do not directly account for
              future weather conditions, appliance-level
              usage or unexpected changes in household
              behavior.

            </p>

          </div>

        </div>

        <div className="performance-limitation">

          <AlertTriangle size={22} />

          <div>

            <h3>Electricity Bill Estimation</h3>

            <p>

              Electricity costs are calculated using
              forecasted consumption and the configured
              Sri Lankan domestic electricity tariff.

              Actual bills may differ due to forecasting
              errors, tariff revisions and billing conditions.

            </p>

          </div>

        </div>

      </div>

      {/* Evaluation metric definitions */}

      <div className="content-card">

        <h2>Evaluation Metrics</h2>

        <div className="performance-metric-definition">

          <h3>MAE — Mean Absolute Error</h3>

          <p>

            Measures the average absolute difference
            between actual and predicted values.

          </p>

        </div>

        <div className="performance-metric-definition">

          <h3>MSE — Mean Squared Error</h3>

          <p>

            Measures the average squared prediction
            error and penalizes larger errors.

          </p>

        </div>

        <div className="performance-metric-definition">

          <h3>RMSE — Root Mean Squared Error</h3>

          <p>

            Measures the square root of the mean
            squared error in the original measurement
            unit.

          </p>

        </div>

        <div className="performance-metric-definition">

          <h3>R² — Coefficient of Determination</h3>

          <p>

            Measures model performance relative
            to predicting the mean observed value.
            Higher values generally indicate a better fit.

          </p>

        </div>

        <div className="performance-metric-definition">

          <h3>Mean Total Absolute Error</h3>

          <p>

            Measures the average absolute difference
            between actual and predicted total
            consumption across forecast windows.

          </p>

        </div>

        <div className="performance-metric-definition">

          <h3>Mean Total Signed Error</h3>

          <p>

            Measures the average difference between
            predicted and actual total consumption.
            Positive values indicate overestimation,
            while negative values indicate underestimation.

          </p>

        </div>

      </div>

      <div className="performance-footer-note">

        <BarChart3 size={20} />

        <p>

          All evaluation results are based on recorded
          model development and testing experiments.
          These are historical evaluation results,
          not live model accuracy measurements.

        </p>

      </div>

    </div>

  );

}

export default TechnicalEvaluation;