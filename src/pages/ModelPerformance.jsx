import {
  ShieldCheck,
  CalendarDays,
  Calendar,
  CalendarRange,
  TrendingUp,
  CloudSun,
  Plug,
  Users,
  Zap,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  Lightbulb,
  Wallet,
  Info
} from "lucide-react";

import "./InsightsTips.css";

function ModelPerformance() {

  const predictionPeriods = [
    {
      title: "1-Day Prediction",
      description:
        "Estimate tomorrow's electricity consumption.",
      purpose:
        "Useful for daily electricity usage planning.",
      reliability:
        "Useful for near-term planning; actual usage may still vary.",
      icon: Calendar
    },
    {
      title: "7-Day Prediction",
      description:
        "Estimate electricity consumption for the next seven days.",
      purpose:
        "Useful for weekly energy management.",
      reliability:
        "The seven-day forecast had the lowest overall daily RMSE in our latest multi-day tests.",
      icon: CalendarDays
    },
    {
      title: "30-Day Prediction",
      description:
        "Estimate monthly electricity consumption and costs.",
      purpose:
        "Useful for monthly electricity budgeting.",
      reliability:
        "Longer forecasts have greater uncertainty.",
      icon: CalendarRange
    }
  ];

  const affectingFactors = [
    {
      title: "Weather Changes",
      description:
        "Hot weather may increase the use of fans and air conditioners.",
      icon: CloudSun
    },
    {
      title: "Electrical Appliances",
      description:
        "Using additional appliances or operating them for longer periods may increase electricity consumption.",
      icon: Plug
    },
    {
      title: "Household Activities",
      description:
        "Visitors, holidays and changes in daily routines can affect electricity usage.",
      icon: Users
    },
    {
      title: "Very High or Unusual Electricity Consumption",
      description:
        "Very high or unusual electricity usage can lead to larger prediction errors. Use these forecasts with extra caution.",
      icon: Zap
    }
  ];

  const usageTips = [
    "Enter accurate daily electricity consumption values.",
    "Use the most recent seven consecutive days of electricity usage.",
    "Generate updated predictions when your electricity usage changes.",
    "Compare predicted consumption with actual electricity meter readings.",
    "Use monthly predictions as estimates for financial planning."
  ];

  return (

    <div className="insights-page premium-insights">

      {/* Page Header */}

      <div className="smart-page-heading"><div className="smart-page-heading-text">

        <h1>Prediction Insights</h1>

        <p>
          Understand your electricity predictions
          and make better energy management decisions.
        </p>

      </div><div className="page-leaf-icon" aria-hidden="true"><BarChart3 size={22} /></div></div>

      {/* Introduction */}

      <div className="insights-introduction">

        <div className="insights-intro-icon">

          <ShieldCheck size={32} />

        </div>

        <div>

          <h2>Understand Your Predictions</h2>

          <p>
            SmartEnergy AI analyzes your previous
            seven days of electricity consumption
            using a household-relative CatBoost model to estimate future electricity usage
            and monthly electricity costs.
          </p>

          <p>
            These predictions help you plan your
            electricity usage, manage your budget
            and identify opportunities to reduce
            energy expenses.
          </p>

        </div>

      </div>

      {/* Basic Information */}

      <div className="insights-stats-grid">

        <div className="insights-stat-card">

          <div className="insights-icon">

            <CalendarDays size={25} />

          </div>

          <p>Required Electricity Usage Data</p>

          <h2>7 Days</h2>

          <span>
            Your recent daily electricity consumption
          </span>

        </div>

        <div className="insights-stat-card">

          <div className="insights-icon">

            <TrendingUp size={25} />

          </div>

          <p>Available Prediction Periods</p>

          <h2>1, 7, 30 Days</h2>

          <span>
            Daily, weekly and monthly forecasts
          </span>

        </div>

      </div>

      {/* Prediction Periods */}

      <div className="insights-card">

        <h2>How Reliable Are Your Predictions?</h2>

        <p className="insights-description">

          Different prediction periods support
          different electricity management needs.

        </p>

        {predictionPeriods.map(
          ({ title, description, purpose,
             reliability, icon: Icon }) => (

            <div
              className="insights-period-item"
              key={title}
            >

              <div className="insights-icon">

                <Icon size={24} />

              </div>

              <div className="insights-item-content">

                <h3>{title}</h3>

                <p>{description}</p>

                <p>{purpose}</p>

                <div className="insights-period-note">

                  <Info size={16} />

                  <span>{reliability}</span>

                </div>

              </div>

            </div>

          )
        )}

        <div className="insights-information">

          <Info size={22} />

          <p>
            Daily and weekly forecasts had lower overall daily errors than monthly forecasts in our latest tests. Reliability also depends on your electricity consumption patterns.
          </p>

        </div>

      </div>

      {/* Factors Affecting Predictions */}

      <div className="insights-section-header">

        <h2>What Can Affect Your Predictions?</h2>

        <p>
          Electricity consumption can change
          due to everyday household activities.
        </p>

      </div>

      <div className="insights-factors-grid">

        {affectingFactors.map(
          ({ title, description, icon: Icon }) => (

            <div
              className="insights-factor-card"
              key={title}
            >

              <div className="insights-icon">

                <Icon size={26} />

              </div>

              <h3>{title}</h3>

              <p>{description}</p>

            </div>

          )
        )}

      </div>

      {/* Tips for Using Predictions */}

      <div className="insights-card">

        <div className="insights-heading-row">

          <Lightbulb size={25} />

          <h2>Get Better Prediction Results</h2>

        </div>

        <p className="insights-description">

          Follow these simple practices when
          using SmartEnergy AI.

        </p>

        {usageTips.map((tip) => (

          <div
            className="insights-tip-row"
            key={tip}
          >

            <CheckCircle size={21} />

            <p>{tip}</p>

          </div>

        ))}

      </div>

      {/* Electricity Cost Information */}

      <div className="insights-card">

        <div className="insights-heading-row">

          <Wallet size={25} />

          <h2>Understanding Your Estimated Bill</h2>

        </div>

        <p className="insights-description">

          Monthly electricity costs are estimated
          using predicted electricity consumption
          and the configured Sri Lankan domestic
          electricity tariff.

        </p>

        <div className="insights-bill-flow">

          <div className="insights-flow-item">

            <Zap size={26} />

            <strong>Electricity Usage</strong>

            <span>Predicted monthly units</span>

          </div>

          <span className="insights-flow-arrow">
            →
          </span>

          <div className="insights-flow-item">

            <BarChart3 size={26} />

            <strong>Electricity Tariff</strong>

            <span>Energy and fixed charges</span>

          </div>

          <span className="insights-flow-arrow">
            →
          </span>

          <div className="insights-flow-item">

            <Wallet size={26} />

            <strong>Estimated Bill</strong>

            <span>Expected monthly cost</span>

          </div>

        </div>

        <p className="insights-description">

          Use the Bill Estimator and Energy Budget
          Planner to understand your expected
          electricity expenses.

        </p>

      </div>

      {/* Important Notice */}

      <div className="insights-warning">

        <AlertTriangle size={25} />

        <div>

          <h3>Important Notice</h3>

          <p>
            Electricity predictions and estimated
            bills are not guaranteed values.
            Monthly consumption may be overestimated
            or underestimated.
          </p>

          <p>
            Your actual electricity bill may differ
            due to changes in electricity usage,
            tariff revisions, billing periods
            and applicable charges.
          </p>

        </div>

      </div>

    </div>

  );

}

export default ModelPerformance;