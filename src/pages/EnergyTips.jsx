import { useState } from "react";

import {
  Lightbulb,
  Plug,
  Wind,
  BarChart3,
  Sun,
  Leaf,
  Refrigerator,
  WashingMachine,
  Zap,
  Wallet,
  Target,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Calculator
} from "lucide-react";

import {
  getLatestMonthlyPrediction
} from "../services/storage";

import {
  calculateBill,
  analyzeBudget
} from "../services/api";

import "./InsightsTips.css";

function EnergyTips() {

  const [latestPrediction] = useState(
    getLatestMonthlyPrediction
  );

  const [reduction, setReduction] = useState(10);

  const [budget, setBudget] = useState("");

  const [savings, setSavings] = useState(null);

  const [budgetResult, setBudgetResult] =
    useState(null);

  const [loading, setLoading] = useState(false);

  const [budgetLoading, setBudgetLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [budgetError, setBudgetError] =
    useState("");

  // Get actual consumption

  const actualConsumption =
    latestPrediction?.input_consumption || [];

  const actualTotal = actualConsumption.reduce(
    (sum, value) => sum + Number(value),
    0
  );

  const actualAverage = actualConsumption.length
    ? actualTotal / actualConsumption.length
    : 0;

  // Get monthly forecast

  const forecast =
    latestPrediction?.result?.forecast || [];

  const hasPrediction = forecast.length === 30;

  const predictedTotal = forecast.reduce(
    (sum, item) =>
      sum + Number(item.consumption),
    0
  );

  const predictedAverage = forecast.length
    ? predictedTotal / forecast.length
    : 0;

  const estimatedBill =
    latestPrediction?.result?.estimated_bill;

  const reliability =
    latestPrediction?.result?.reliability;

  // Compare actual and predicted consumption

  const usageChange = actualAverage > 0
    ? (
        (predictedAverage - actualAverage) /
        actualAverage
      ) * 100
    : null;

  // Calculate energy saving targets

  const targetConsumption =
    predictedTotal * (1 - reduction / 100);

  const savedConsumption =
    predictedTotal - targetConsumption;

  const targetDailyUsage =
    targetConsumption / 30;

  // Format currency

  const money = (value) =>
    Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // Extract bill response

  function extractBill(response) {
    const candidates = [response, response?.bill_details, response?.bill,
      response?.data, response?.result, response?.data?.bill_details,
      response?.data?.bill, response?.result?.bill_details, response?.result?.bill];
    const keys = ["estimated_bill", "total_bill", "totalBill", "estimatedBill", "total_amount", "totalAmount", "bill_amount", "billAmount", "total_cost", "totalCost", "total"];
    for (const bill of candidates) {
      if (!bill || typeof bill !== "object") continue;
      for (const key of keys) {
        const value = bill[key];
        if ((typeof value === "number" || (typeof value === "string" && value.trim() !== "")) && Number.isFinite(Number(value)) && Number(value) >= 0) {
          return { estimated_bill: Number(value), tariff_effective_date: bill.tariff_effective_date ?? response?.tariff_effective_date ?? response?.bill_details?.tariff_effective_date ?? response?.bill?.tariff_effective_date };
        }
      }
    }
    console.warn("Unrecognized bill response fields:", response);
    throw new Error("Invalid bill response.");
  }

  function isBelowMinimum(result) {
    return result?.minimumBill != null && result?.monthlyBudget != null &&
      Number.isFinite(Number(result.minimumBill)) &&
      Number.isFinite(Number(result.monthlyBudget)) &&
      Number(result.monthlyBudget) < Number(result.minimumBill);
  }

  // Calculate potential electricity cost savings

  async function calculateSavings() {

    setLoading(true);
    setError("");
    setSavings(null);

    try {

      const [currentResponse, targetResponse] =
        await Promise.all([

          calculateBill(predictedTotal),

          calculateBill(targetConsumption)

        ]);

      const currentBill =
        extractBill(currentResponse);

      const targetBill =
        extractBill(targetResponse);

      const currentCost =
        Number(currentBill.estimated_bill);

      const targetCost =
        Number(targetBill.estimated_bill);

      setSavings({

        currentBill: currentCost,

        targetBill: targetCost,

        monthlySaving:
          currentCost - targetCost,

        tariffDate:
          targetBill.tariff_effective_date

      });

    } catch (error) {

      setError(
        error.message ||
        "Unable to calculate cost savings."
      );

    } finally {

      setLoading(false);

    }
  }

  // Analyze monthly budget

  async function handleBudget(event) {

    event.preventDefault();

    setBudgetError("");
    setBudgetResult(null);

    const monthlyBudget = Number(budget);

    if (
      budget.trim() === "" ||
      !Number.isFinite(monthlyBudget) ||
      monthlyBudget <= 0
    ) {

      setBudgetError(
        "Please enter a valid monthly budget."
      );

      return;
    }

    try {

      setBudgetLoading(true);

      const response = await analyzeBudget(
        monthlyBudget,
        predictedTotal
      );

      setBudgetResult(response);

    } catch (error) {

      setBudgetError(
        error.message ||
        "Unable to analyze monthly budget."
      );

    } finally {

      setBudgetLoading(false);

    }
  }

  // Generate personalized recommendations

  const recommendations = [];

  if (hasPrediction) {

    if (usageChange !== null && usageChange > 20) {

      recommendations.push({

        title: "Potential Consumption Increase",

        description:
          "Your predicted daily electricity usage is more than 20% higher than your recent daily average. Monitor high-energy appliances and review unnecessary electricity usage.",

        icon: TrendingUp

      });

    } else if (
      usageChange !== null &&
      usageChange < -10
    ) {

      recommendations.push({

        title: "Potential Consumption Reduction",

        description:
          "Your forecast suggests lower daily consumption than your recent average. Continue monitoring your actual electricity usage to confirm this improvement.",

        icon: TrendingDown

      });

    } else if (usageChange !== null) {

      recommendations.push({

        title: "Monitor Your Consumption Pattern",

        description:
          "Your predicted daily consumption is relatively close to your recent usage. Maintain efficient habits and monitor daily changes.",

        icon: BarChart3

      });

    }

    if (predictedTotal > 180) {

      recommendations.push({

        title: "High Monthly Electricity Usage",

        description:
          "Your predicted monthly consumption exceeds 180 kWh. Review the operating hours of air conditioners, water heaters and other high-energy appliances if you use them.",

        icon: Zap

      });

    } else if (predictedTotal > 90) {

      recommendations.push({

        title: "Manage Monthly Consumption",

        description:
          "Your predicted consumption exceeds 90 kWh. Reducing unnecessary appliance usage may help lower your electricity bill.",

        icon: Target

      });

    } else {

      recommendations.push({

        title: "Maintain Efficient Energy Usage",

        description:
          "Your predicted monthly consumption is within 90 kWh. Continue monitoring electricity usage and avoiding unnecessary standby power.",

        icon: Leaf

      });

    }

    recommendations.push({

      title: "Set a Daily Electricity Target",

      description:
        `Aim to keep your average daily electricity usage near ${targetDailyUsage.toFixed(2)} kWh to achieve your selected ${reduction}% reduction target.`,

      icon: Target

    });

    if (
      budgetResult &&
      budgetResult.difference < 0
    ) {

      recommendations.push({

        title: "Reduce Monthly Electricity Expenses",

        description:
          !isBelowMinimum(budgetResult)
            ? `Your estimated bill exceeds your budget by Rs. ${money(Math.abs(budgetResult.difference))}. Aim to reduce monthly consumption by ${Number(budgetResult.reduction).toFixed(2)} kWh.`
            : "Your budget is below the configured minimum electricity bill. Consider increasing your budget.",

        icon: Wallet

      });

    }

  }

  // General energy saving tips

  const tips = [

    {
      title: "Use LED Lighting",
      description:
        "Replace traditional bulbs with energy-efficient LED bulbs.",
      icon: Lightbulb
    },

    {
      title: "Reduce Standby Power",
      description:
        "Switch off and unplug unused electrical appliances when safe to do so.",
      icon: Plug
    },

    {
      title: "Optimize Air Conditioning",
      description:
        "Use moderate temperature settings and clean AC filters regularly.",
      icon: Wind
    },

    {
      title: "Monitor Energy Usage",
      description:
        "Track daily electricity consumption using SmartEnergy AI.",
      icon: BarChart3
    },

    {
      title: "Use Natural Light",
      description:
        "Use daylight instead of artificial lighting whenever possible.",
      icon: Sun
    },

    {
      title: "Choose Efficient Appliances",
      description:
        "Purchase appliances with good energy-efficiency ratings.",
      icon: Leaf
    },

    {
      title: "Efficient Refrigerator Usage",
      description:
        "Avoid opening the refrigerator unnecessarily and check door seals.",
      icon: Refrigerator
    },

    {
      title: "Optimize Washing Machine Usage",
      description:
        "Wash full loads and use energy-saving modes when appropriate.",
      icon: WashingMachine
    }

  ];

  return (

    <div className="tips-page premium-tips">

      <div className="smart-page-heading">
        <div className="smart-page-heading-text">
          <h1>Energy Saving Tips</h1>

        <p>
          Personalized recommendations to reduce
          electricity consumption and manage energy costs.
        </p>
        </div>
        <div className="page-leaf-icon" aria-hidden="true">
          <Lightbulb size={22} />
        </div>
      </div>

      <section className="tips-hero">
        <div><small>SMART ENERGY HABITS</small><h2>Small changes. Smarter savings.</h2><p>Explore practical ways to reduce household electricity usage and plan your monthly expenses.</p></div>
        <div className="tips-hero-art" aria-hidden="true"><Lightbulb size={64} strokeWidth={1.5} /></div>
      </section>

      {!hasPrediction ? (

        <div className="tips-notice">

          <AlertTriangle size={24} />

          <div>

            <h3>No Monthly Prediction Available</h3>

            <p>
              Generate a 30-day electricity prediction
              to receive personalized energy saving
              recommendations.
            </p>

          </div>

        </div>

      ) : (

        <>

          <div className="tips-prediction-notice">

            <CheckCircle size={20} />

            <span>
              Analysis based on your latest
              30-day prediction.
              {" "}Last recorded date:{" "}
              {latestPrediction.last_date}
            </span>

          </div>

          <div className="tips-section-title">

            <h2>Personal Energy Analysis</h2>

            <p>
              Compare your recent electricity usage
              with your predicted monthly consumption.
            </p>

          </div>

          <div className="stats-grid">

            <div className="stat-card">

              <div className="stat-icon">
                <Zap size={24} />
              </div>

              <p>Actual 7-Day Consumption</p>

              <h2>
                {actualTotal.toFixed(2)} kWh
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <TrendingUp size={24} />
              </div>

              <p>Predicted Monthly Consumption</p>

              <h2>
                {predictedTotal.toFixed(2)} kWh
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <Wallet size={24} />
              </div>

              <p>Estimated Monthly Bill</p>

              <h2>
                {estimatedBill != null
                  ? `Rs. ${money(estimatedBill)}`
                  : "Not available"}
              </h2>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <BarChart3 size={24} />
              </div>

              <p>Predicted Daily Average</p>

              <h2>
                {predictedAverage.toFixed(2)} kWh
              </h2>

            </div>

          </div>

          {/* Consumption comparison */}

          <div className="content-card">

            <h2>Daily Consumption Comparison</h2>

            <div className="tips-comparison-row">

              <span>Actual Daily Average</span>

              <strong>
                {actualAverage.toFixed(2)} kWh
              </strong>

            </div>

            <div className="tips-comparison-row">

              <span>Predicted Daily Average</span>

              <strong>
                {predictedAverage.toFixed(2)} kWh
              </strong>

            </div>

            <div className="tips-comparison-row">

              <span>Predicted Usage Change</span>

              <strong
                className={
                  usageChange === null
                    ? ""
                    : usageChange > 0
                      ? "tips-negative"
                      : "tips-positive"
                }
              >

                {usageChange === null
                  ? "Not available"
                  : `${usageChange > 0 ? "+" : ""}${usageChange.toFixed(2)}%`}

              </strong>

            </div>

            <p className="tips-hint">

              This comparison represents a forecast,
              not a confirmed future increase or decrease.

            </p>

          </div>

          {/* Model reliability */}

          {reliability?.message && (

            <div className="tips-notice">

              <AlertTriangle size={24} />

              <div>

                <h3>Prediction Reliability</h3>

                <p>
                  {reliability.message}
                </p>

              </div>

            </div>

          )}

          {/* Energy saving calculator */}

          <div className="content-card">

            <h2>Energy Saving Target Calculator</h2>

            <p>
              Select how much electricity consumption
              you would like to reduce.
            </p>

            <div className="tips-slider-header">

              <strong>Reduction Target</strong>

              <span>{reduction}%</span>

            </div>

            <input
              className="tips-slider"
              type="range"
              min="5"
              max="30"
              step="5"
              value={reduction}
              disabled={loading}
              onChange={(event) => {

                setReduction(
                  Number(event.target.value)
                );

                setSavings(null);
                setError("");

              }}
            />

            <div className="tips-slider-labels">

              <span>5%</span>
              <span>10%</span>
              <span>15%</span>
              <span>20%</span>
              <span>25%</span>
              <span>30%</span>

            </div>

            <div className="tips-bar-label">

              <span>Predicted Monthly Usage</span>

              <strong>
                {predictedTotal.toFixed(2)} kWh
              </strong>

            </div>

            <div className="tips-progress">

              <div
                className="tips-progress-current"
                style={{ width: "100%" }}
              />

            </div>

            <div className="tips-bar-label">

              <span>Target Monthly Usage</span>

              <strong>
                {targetConsumption.toFixed(2)} kWh
              </strong>

            </div>

            <div className="tips-progress">

              <div
                className="tips-progress-target"
                style={{
                  width: `${100 - reduction}%`
                }}
              />

            </div>

            <div className="tips-target-grid">

              <div className="tips-target-card">

                <Zap size={24} />

                <p>Monthly Energy Saving</p>

                <h3>
                  {savedConsumption.toFixed(2)} kWh
                </h3>

              </div>

              <div className="tips-target-card">

                <Target size={24} />

                <p>Target Daily Usage</p>

                <h3>
                  {targetDailyUsage.toFixed(2)} kWh
                </h3>

              </div>

            </div>

            <button
              type="button"
              className="tips-primary-button"
              onClick={calculateSavings}
              disabled={loading}
            >

              <Calculator size={20} />

              {loading
                ? "Calculating Savings..."
                : "Calculate Potential Cost Savings"}

            </button>

            {error && (

              <div className="tips-notice">

                <AlertTriangle size={20} />

                <p>{error}</p>

              </div>

            )}

            {savings && (

              <div className="tips-savings-result">

                <h3>Potential Electricity Cost Savings</h3>

                <div className="tips-comparison-row">

                  <span>Current Estimated Bill</span>

                  <strong>
                    Rs. {money(savings.currentBill)}
                  </strong>

                </div>

                <div className="tips-comparison-row">

                  <span>Target Estimated Bill</span>

                  <strong>
                    Rs. {money(savings.targetBill)}
                  </strong>

                </div>

                <div className="tips-saving-total">

                  <p>Potential Monthly Saving</p>

                  <h2>
                    Rs. {money(savings.monthlySaving)}
                  </h2>

                </div>

                <p className="tips-hint">

                  Tariff effective date:{" "}
                  {savings.tariffDate || "Not available"}

                </p>

                <p className="tips-hint">

                  Savings are estimates calculated using
                  the configured Sri Lankan electricity
                  tariff and a 30-day billing period.

                </p>

              </div>

            )}

          </div>

          {/* Budget-based recommendations */}

          <div className="content-card">

            <h2>Budget-Based Energy Recommendations</h2>

            <p>
              Enter your monthly electricity budget
              to calculate a suitable consumption target.
            </p>

            <form onSubmit={handleBudget}>

              <label className="tips-form-label">

                Monthly Electricity Budget (Rs.)

              </label>

              <input
                className="tips-form-input"
                type="number"
                min="0.01"
                step="0.01"
                value={budget}
                placeholder="Enter monthly budget"
                disabled={budgetLoading}
                onChange={(event) => {

                  setBudget(event.target.value);
                  setBudgetResult(null);
                  setBudgetError("");

                }}
                required
              />

              <button
                type="submit"
                className="tips-primary-button"
                disabled={budgetLoading}
              >

                <Target size={20} />

                {budgetLoading
                  ? "Analyzing Budget..."
                  : "Analyze My Budget"}

              </button>

            </form>

            {budgetError && (

              <div className="tips-notice">

                <AlertTriangle size={20} />

                <p>{budgetError}</p>

              </div>

            )}

            {budgetResult && (

              <div className="tips-savings-result">

                <div className="tips-comparison-row">

                  <span>Monthly Budget</span>

                  <strong>
                    Rs. {money(budgetResult.monthlyBudget)}
                  </strong>

                </div>

                <div className="tips-comparison-row">

                  <span>Estimated Bill</span>

                  <strong>
                    Rs. {money(budgetResult.predictedBill)}
                  </strong>

                </div>

                <div className="tips-comparison-row">

                  <span>Target Monthly Consumption</span>

                  <strong>

                    {budgetResult.targetUsage != null
                      ? `${Number(budgetResult.targetUsage).toFixed(2)} kWh`
                      : "Not available"}

                  </strong>

                </div>

                <div className="tips-comparison-row">

                  <span>Recommended Daily Limit</span>

                  <strong>

                    {budgetResult.dailyLimit != null
                      ? `${Number(budgetResult.dailyLimit).toFixed(2)} kWh`
                      : "Not available"}

                  </strong>

                </div>

                <div className="tips-comparison-row">

                  <span>Required Monthly Reduction</span>

                  <strong>

                    {budgetResult.reduction != null
                      ? `${Number(budgetResult.reduction).toFixed(2)} kWh`
                      : "Not available"}

                  </strong>

                </div>

                {isBelowMinimum(budgetResult) ? (

                  <div className="tips-notice">

                    <AlertTriangle size={22} />

                    <p>

                      Your budget is below the minimum
                      estimated electricity bill of Rs.{" "}
                      {money(budgetResult.minimumBill)}.

                    </p>

                  </div>

                ) : budgetResult.difference < 0 ? (

                  <div className="tips-notice">

                    <AlertTriangle size={22} />

                    <p>

                      Your estimated bill exceeds your
                      budget by Rs.{" "}
                      {money(
                        Math.abs(budgetResult.difference)
                      )}. Aim to reduce monthly consumption by{" "}
                      {Number(budgetResult.reduction).toFixed(2)} kWh.

                    </p>

                  </div>

                ) : (

                  <div className="tips-prediction-notice">

                    <CheckCircle size={22} />

                    <p>

                      Your estimated bill is within
                      your monthly budget.

                    </p>

                  </div>

                )}

              </div>

            )}

          </div>

          {/* Personalized recommendations */}

          <div className="tips-section-title">

            <h2>Personalized Recommendations</h2>

            <p>
              Recommendations based on your consumption
              forecast and selected energy saving target.
            </p>

          </div>

          <div className="tips-grid">

            {recommendations.map(
              ({ title, description, icon: Icon }) => (

                <div
                  className="tip-card personalized-tip"
                  key={title}
                >

                  <div className="stat-icon">

                    <Icon size={28} />

                  </div>

                  <span className="tips-personalized-tag">

                    Personalized

                  </span>

                  <h3>{title}</h3>

                  <p>{description}</p>

                </div>

              )
            )}

          </div>

        </>

      )}

      {/* General recommendations */}

      <div className="tips-section-title">

        <h2>General Energy Saving Tips</h2>

        <p>
          Everyday practices to improve household
          energy efficiency.
        </p>

      </div>

      <div className="tips-grid">

        {tips.map(
          ({ title, description, icon: Icon }) => (

            <div className="tip-card" key={title}>

              <div className="stat-icon">

                <Icon size={28} />

              </div>

              <h3>{title}</h3>

              <p>{description}</p>

            </div>

          )
        )}

      </div>

    </div>

  );

}

export default EnergyTips;