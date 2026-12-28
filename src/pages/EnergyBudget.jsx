import { useState } from "react";

import {
  Wallet,
  Zap,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

import { analyzeBudget } from "../services/api";

import {
  getLatestMonthlyPrediction,
} from "../services/storage";

import "./EnergyBudget.css";
import "./InsightsTips.css";

function EnergyBudget() {

  const [budget, setBudget] = useState("");
  const [consumption, setConsumption] = useState("");

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Get latest saved 30-day prediction

  const [latestPrediction] = useState(
    getLatestMonthlyPrediction
  );

  const forecast =
    latestPrediction?.result?.forecast || [];

  const hasMonthlyPrediction =
    forecast.length === 30;

  const predictedUsage = forecast.reduce(
    (sum, item) =>
      sum + Number(item.consumption),
    0
  );

  // Import predicted monthly consumption

  function usePredictedConsumption() {

    if (
      !hasMonthlyPrediction ||
      !Number.isFinite(predictedUsage) ||
      predictedUsage < 0
    ) {
      setError("No valid 30-day prediction available.");
      return;
    }

    setConsumption(predictedUsage.toFixed(2));
    setResult(null);
    setError("");
  }

  // Calculate energy budget

  const calculateBudget = async (event) => {

    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const data = await analyzeBudget(
        budget,
        consumption
      );

      setResult(data);

    } catch (error) {

      setError(
        error.message || "Unable to analyze energy budget."
      );

    } finally {

      setLoading(false);

    }
  };

  const money = (value) =>
    value == null ? "Not available" : Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const units = (value) =>
    value == null
      ? "Not available"
      : `${Number(value).toFixed(2)} kWh`;

  // A budget can exceed the minimum bill but still be below the forecast bill.
  const belowMinimumBill = result != null &&
    result.minimumBill != null &&
    Number(result.monthlyBudget) < Number(result.minimumBill);

  const hasUsageTarget = result != null &&
    !belowMinimumBill &&
    [result.targetUsage, result.reduction, result.dailyLimit].every(
      (value) => value != null && Number.isFinite(Number(value)) && Number(value) >= 0
    );

  return (

    <div className="budget-page premium-budget">

      <div className="smart-page-heading"><div className="smart-page-heading-text">

        <h1>Energy Budget Planner</h1>

        <p>
          Plan your monthly electricity expenses
          and manage your household energy consumption.
        </p>

      </div><div className="page-leaf-icon" aria-hidden="true"><Wallet size={22} /></div></div>

      <section className="budget-hero">
        <div><small>SMART BUDGET MANAGEMENT</small>
          <h2>Take control of your energy expenses.</h2>
          <p>Plan. Reduce. Save.</p>
          <p>Set a monthly budget and discover your electricity usage target.</p>
        </div>
        <div className="budget-hero-art" aria-hidden="true">
          <Wallet size={76} strokeWidth={1.5} />
          <span>Rs.</span>
        </div>
      </section>
      <div className="content-card">
        <div className="budget-form-heading"><Target size={24} /><div>
        <h2>Set Your Monthly Budget</h2>
        <p>Enter your monthly budget and estimated electricity usage.</p>
        </div></div>

        <form onSubmit={calculateBudget}>

          <label className="form-label" htmlFor="monthly-budget">
            Monthly Budget (Rs.)
          </label>

          <input
            id="monthly-budget" className="form-input"
            type="number"
            min="1"
            step="0.01"
            placeholder="Enter your monthly budget"
            value={budget}
            onChange={(e) => {
              setBudget(e.target.value);
              setResult(null);
              setError("");
            }}
            disabled={loading}
            required
          />

          <label className="form-label" htmlFor="monthly-consumption">
            Monthly Electricity Consumption (kWh)
          </label>

          <input
            id="monthly-consumption" className="form-input"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter estimated monthly consumption"
            value={consumption}
            onChange={(e) => {
              setConsumption(e.target.value);
              setResult(null);
              setError("");
            }}
            disabled={loading}
            required
          />

          {/* Import latest monthly prediction */}

          {hasMonthlyPrediction ? (

            <button
              type="button"
              className="budget-import-button"
              onClick={usePredictedConsumption}
              disabled={loading}
            >

              <TrendingUp size={18} />

              Use Latest 30-Day Prediction ({units(predictedUsage)})

            </button>

          ) : (

            <p className="budget-prediction-notice">

              No saved 30-day prediction available.
              Generate a 30-day prediction or enter
              your monthly consumption manually.

            </p>

          )}

          <p className="input-hint">
            Electricity costs are calculated using the
            configured Sri Lankan domestic block tariff.
          </p>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >

            <Target size={20} />

            {loading
              ? "Analyzing Budget..."
              : "Analyze Energy Budget"}

          </button>

        </form>

        {error && (

          <div className="budget-warning">

            <AlertTriangle size={22} />

            <p>{error}</p>

          </div>

        )}

      </div>

      {result && (

        <>

          <h2 className="budget-section-title">Your Energy Budget Overview</h2>
          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-icon">
                <Wallet size={24} />
              </div>

              <p>Monthly Budget</p>

              <h2>
                Rs. {money(result.monthlyBudget)}
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <TrendingUp size={24} />
              </div>

              <p>Estimated Bill</p>

              <h2>
                Rs. {money(result.predictedBill)}
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <Zap size={24} />
              </div>

              <p>Monthly Consumption</p>

              <h2>
                {units(result.predictedUsage)}
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <Target size={24} />
              </div>

              <p>Target Consumption</p>

              <h2>
                {units(result.targetUsage)}
              </h2>

            </div>

          </div>

          <div className="content-card">

            <h2>Budget Analysis</h2>

            <div className="budget-progress-label">

              <span>Budget Utilization</span>

              <strong>
                {Number(result.utilization).toFixed(1)}%
              </strong>

            </div>

            <div className="budget-progress">

              <div
                className={
                  result.difference < 0
                    ? "budget-fill exceeded"
                    : "budget-fill"
                }
                style={{
                  width: `${Math.max(0, Math.min(Number(result.utilization), 100))}%`,
                }}
              />

            </div>

            {result.difference < 0 ? (

              <div className="budget-warning">

                <AlertTriangle size={24} />

                <div>

                  <h3>Budget Exceeded</h3>

                  <p>
                    Your estimated bill exceeds your
                    budget by Rs.{" "}
                    {money(Math.abs(result.difference))}.
                  </p>

                </div>

              </div>

            ) : (

              <div className="budget-success">

                <CheckCircle size={24} />

                <div>

                  <h3>Within Budget</h3>

                  <p>
                    Remaining budget: Rs.{" "}
                    {money(result.difference)}
                  </p>

                </div>

              </div>

            )}

          </div>

          <div className="content-card">

            <h2>Electricity Bill Breakdown</h2>

            <p>
              Energy Charge:{" "}
              <strong>
                Rs. {money(result.billDetails?.energy_charge)}
              </strong>
            </p>

            <p>
              Fixed Charge:{" "}
              <strong>
                Rs. {money(result.billDetails?.fixed_charge)}
              </strong>
            </p>

            <p>
              Estimated Total Bill:{" "}
              <strong>
                Rs. {money(result.predictedBill)}
              </strong>
            </p>

            <p>
              Tariff effective date:{" "}
              {result.billDetails?.tariff_effective_date}
            </p>

          </div>

          {hasUsageTarget && Number(result.predictedUsage) > 0 && (
            <div className="content-card budget-target-panel">
              <h2>Your Energy Saving Target</h2>
              <div className="budget-progress-label"><span>Current monthly usage</span><strong>{units(result.predictedUsage)}</strong></div>
              <div className="budget-progress"><div className="budget-fill current" style={{width: "100%"}} /></div>
              <div className="budget-progress-label"><span>Usage target (up to)</span><strong>{units(result.targetUsage)}</strong></div>
              <div className="budget-progress"><div className="budget-fill" style={{width: `${Math.max(0, Math.min(100, Number(result.targetUsage) / Number(result.predictedUsage) * 100))}%`}} /></div>
              <div className="budget-target-grid">
                <div><p>Required reduction</p><strong>{units(result.reduction)}</strong></div>
                <div><p>Recommended daily limit</p><strong>{units(result.dailyLimit)}</strong></div>
              </div>
            </div>
          )}
          <div className="model-card">

            <h3>Energy Saving Recommendations</h3>

            {belowMinimumBill ? (

              <p>
                Your budget is lower than the minimum
                electricity bill of Rs.{" "}
                {money(result.minimumBill)}.
                Please increase your monthly budget.
              </p>

            ) : !hasUsageTarget ? (
              <p>
                A usage target is not available. Please try analyzing your budget again.
              </p>
            ) : (

              <>

                <p>
                  Recommended daily usage limit:{" "}
                  <strong>
                    {units(result.dailyLimit)}
                  </strong>
                </p>

                <p>
                  Required monthly consumption reduction:{" "}
                  <strong>
                    {units(result.reduction)}
                  </strong>
                </p>

                <p>

                  {Number(result.difference) < 0
                    ? "Reduce unnecessary electricity usage to stay within your monthly budget."
                    : "Your estimated consumption is within your monthly budget."}

                </p>

              </>

            )}

          </div>

        </>

      )}

    </div>

  );

}

export default EnergyBudget;