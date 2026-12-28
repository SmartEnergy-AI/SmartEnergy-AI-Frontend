
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Calculator,
  Zap,
  Wallet,
  AlertTriangle,
  TrendingUp,
  Receipt,
  Info,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import { calculateBill } from "../services/api";

import {
  getLatestMonthlyPrediction,
} from "../services/storage";

import "./BillEstimator.css";

function BillEstimator() {
  const [units, setUnits] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [imported, setImported] = useState(false);

  const [latestPrediction] = useState(
    getLatestMonthlyPrediction
  );

  const forecast =
    latestPrediction?.result?.forecast || [];

  const hasMonthlyPrediction =
    forecast.length === 30;

  const predictedTotal = forecast.reduce(
    (sum, item) =>
      sum + Number(item.consumption),
    0
  );

  function formatMoney(value) {
    return Number(value).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }

  function usePredictedConsumption() {
    setUnits(predictedTotal.toFixed(2));
    setResult(null);
    setError("");
    setImported(true);
  }

  async function handleCalculate(event) {
    event.preventDefault();

    setError("");
    setResult(null);

    const consumption = Number(units);

    if (
      units.trim() === "" ||
      !Number.isFinite(consumption) ||
      consumption < 0
    ) {
      setError(
        "Please enter a valid electricity consumption."
      );
      return;
    }

    try {
      setLoading(true);

      const response = await calculateBill(
        consumption
      );

      const bill =
        response.bill_details ||
        response.bill ||
        response;

      const totalBill = bill.total_bill ?? bill.estimated_bill;
      const energyCharge = bill.energy_charge;
      const fixedCharge = bill.fixed_charge;

      if (
        [totalBill, energyCharge, fixedCharge].some(
          (value) => value == null || !Number.isFinite(Number(value))
        )
      ) {
        throw new Error(
          "Invalid bill response from the server."
        );
      }

      setResult({
        ...bill,
        units: bill.consumption ?? bill.units ?? consumption,
        estimated_bill: Number(totalBill),
        energy_charge: Number(energyCharge),
        fixed_charge: Number(fixedCharge),
        breakdown: Array.isArray(bill.breakdown)
          ? bill.breakdown.map((item) => ({
              ...item,
              unit_rate: item.rate ?? item.unit_rate,
            }))
          : [],
      });

    } catch (error) {
      setError(
        error.message === "Failed to fetch"
          ? "Unable to connect to the calculation service. Please try again later."
          : error.message ||
            "Unable to calculate electricity bill."
      );

    } finally {
      setLoading(false);
    }
  }

  const totalCharges = result
    ? Number(result.energy_charge) +
      Number(result.fixed_charge)
    : 0;

  const energyPercentage =
    result && totalCharges > 0
      ? Number(result.energy_charge) /
        totalCharges * 100
      : 0;

  const fixedPercentage =
    result && totalCharges > 0
      ? Number(result.fixed_charge) /
        totalCharges * 100
      : 0;

  return (
    <div className="bill-page">

      {/* Page Header */}

      <div className="bill-page-header">
        <div>
          <h1>Electricity Bill Estimator</h1>

          <p className="bill-subtitle">
            Understand and manage your electricity expenses.
          </p>
        </div>

        <div className="bill-header-icon">
          <Calculator size={24} />
        </div>
      </div>

      {/* Hero Banner */}

      <section className="bill-hero">

        <div className="bill-hero-content">

          <span className="bill-hero-label">
            SMART COST MANAGEMENT
          </span>

          <h2>
            Know your electricity costs.
          </h2>

          <p>Estimate. Budget. Save.</p>

          <small>
            Calculate your household electricity bill
            using Sri Lankan domestic electricity tariffs.
          </small>

        </div>

        <div
          className="bill-hero-art"
          aria-hidden="true"
        >
          <svg viewBox="0 0 160 160">

            <circle
              cx="80"
              cy="80"
              r="68"
              fill="#ffffff"
              opacity="0.07"
            />

            <rect
              x="36"
              y="15"
              width="88"
              height="128"
              rx="12"
              fill="#86efac"
            />

            <rect
              x="43"
              y="22"
              width="74"
              height="114"
              rx="8"
              fill="#dcfce7"
            />

            <path
              d="M85 32 L63 63 H79 L70 86 L101 53 H84 Z"
              fill="#16835b"
            />

            <path
              d="M57 94 H103 M57 105 H103 M57 116 H85"
              stroke="#78c9a1"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <circle
              cx="121"
              cy="120"
              r="26"
              fill="#16835b"
              stroke="#bbf7d0"
              strokeWidth="4"
            />

            <text
              x="121"
              y="126"
              textAnchor="middle"
              fontSize="18"
              fontWeight="bold"
              fill="white"
            >
              Rs.
            </text>

            <path
              d="M16 40 L25 48 M133 25 L139 15 M142 55 L153 51"
              stroke="#86efac"
              strokeWidth="4"
              strokeLinecap="round"
            />

          </svg>
        </div>

      </section>

      {/* Bill Calculation Form */}

      <div className="bill-panel">

        <div className="bill-section-heading">

          <div className="bill-icon">
            <Calculator size={23} />
          </div>

          <div>
            <h2>Calculate Electricity Bill</h2>

            <p>
              Enter your monthly electricity consumption.
            </p>
          </div>

        </div>

        <form onSubmit={handleCalculate}>

          <label htmlFor="monthly-units">
            Monthly Electricity Consumption
          </label>

          <div className="bill-input-wrapper">

            <Zap size={21} />

            <input
              id="monthly-units"
              type="number"
              min="0"
              step="any"
              value={units}
              placeholder="e.g. 150"
              disabled={loading}
              onChange={(event) => {
                setUnits(event.target.value);
                setResult(null);
                setError("");
                setImported(false);
              }}
              required
            />

            <span>kWh</span>

          </div>

          <p className="bill-hint">
            Enter your total electricity consumption
            for a 30-day billing period.
          </p>

          {hasMonthlyPrediction ? (

            <div className="bill-prediction-box">

              <div className="bill-prediction-info">

                <div className="bill-icon">
                  <TrendingUp size={22} />
                </div>

                <div>
                  <h3>Available Monthly Prediction</h3>

                  <p>
                    {predictedTotal.toFixed(2)} kWh
                  </p>

                  <small>
                    Based on readings ending{" "}
                    {latestPrediction.last_date}
                  </small>
                </div>

              </div>

              <button
                type="button"
                className="prediction-import-button"
                onClick={usePredictedConsumption}
                disabled={loading}
              >
                <TrendingUp size={18} />
                Use Latest 30-Day Prediction
              </button>

              {imported && (
                <div className="bill-import-success">
                  <CheckCircle2 size={17} />
                  Prediction imported successfully.
                </div>
              )}

            </div>

          ) : (

            <div className="bill-no-prediction">

              <Info size={20} />

              <div>
                <p>
                  No saved monthly prediction is available.
                </p>

                <Link to="/prediction">
                  Generate a 30-day prediction
                  <ArrowRight size={15} />
                </Link>
              </div>

            </div>

          )}

          {error && (
            <div
              className="bill-error"
              role="alert"
            >
              <AlertTriangle size={20} />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="bill-calculate-button"
            disabled={loading}
          >

            {loading ? (
              <Loader2
                size={20}
                className="bill-spinner"
              />
            ) : (
              <Calculator size={20} />
            )}

            {loading
              ? "Calculating..."
              : "Calculate Electricity Bill"}

          </button>

        </form>

      </div>

      {/* Calculation Results */}

      {result && (

        <section className="bill-results">

          <div className="bill-results-heading">
            <h2>Your Estimated Electricity Bill</h2>

            <p>
              A summary of your expected monthly
              electricity expenses.
            </p>
          </div>

          <div className="bill-grid">

            <div className="bill-card">

              <div className="bill-icon green">
                <Zap size={24} />
              </div>

              <p>Monthly Consumption</p>

              <h2>
                {Number(result.units).toFixed(2)}
                {" "}kWh
              </h2>

              <small>
                Total electricity usage
              </small>

            </div>

            <div className="bill-card">

              <div className="bill-icon gold">
                <Wallet size={24} />
              </div>

              <p>Estimated Total Bill</p>

              <h2>
                Rs. {formatMoney(result.estimated_bill)}
              </h2>

              <small>
                Estimated monthly electricity cost
              </small>

            </div>

          </div>

          {/* Bill Breakdown */}

          <div className="bill-panel">

            <div className="bill-section-heading">

              <div className="bill-icon">
                <Receipt size={23} />
              </div>

              <div>
                <h2>Electricity Bill Breakdown</h2>
                <p>Understand what you are paying for.</p>
              </div>

            </div>

            <div className="bill-row">

              <div className="bill-charge-label">
                <span className="bill-dot energy" />
                Energy Charge
              </div>

              <strong>
                Rs. {formatMoney(result.energy_charge)}
              </strong>

            </div>

            <div className="bill-row">

              <div className="bill-charge-label">
                <span className="bill-dot fixed" />
                Fixed Charge
              </div>

              <strong>
                Rs. {formatMoney(result.fixed_charge)}
              </strong>

            </div>

            {totalCharges > 0 && (

              <div className="bill-charge-visual">

                <div className="bill-charge-bar">

                  <div
                    className="bill-energy-bar"
                    style={{
                      width: `${energyPercentage}%`,
                    }}
                  />

                  <div
                    className="bill-fixed-bar"
                    style={{
                      width: `${fixedPercentage}%`,
                    }}
                  />

                </div>

                <div className="bill-charge-legend">

                  <span>
                    Energy: {energyPercentage.toFixed(1)}%
                  </span>

                  <span>
                    Fixed: {fixedPercentage.toFixed(1)}%
                  </span>

                </div>

              </div>

            )}

            <div className="bill-total">

              <span>Estimated Total Bill</span>

              <strong>
                Rs. {formatMoney(result.estimated_bill)}
              </strong>

            </div>

            <div className="bill-tariff-details">

              <CalendarDays size={19} />

              <div>
                <p>
                  Billing period:{" "}
                  {result.billing_days || 30} days
                </p>

                <p>
                  Tariff effective date:{" "}
                  {result.tariff_effective_date ||
                    "Not available"}
                </p>
              </div>

            </div>

          </div>

          {/* Tariff Table */}

          {Array.isArray(result.breakdown) &&
            result.breakdown.length > 0 && (

            <div className="bill-panel">

              <div className="bill-section-heading">

                <div className="bill-icon">
                  <Zap size={23} />
                </div>

                <div>
                  <h2>Electricity Tariff Breakdown</h2>

                  <p>
                    How your electricity usage is charged.
                  </p>
                </div>

              </div>

              <div className="bill-table-wrapper">

                <table className="bill-table">

                  <thead>
                    <tr>
                      <th>Units (kWh)</th>
                      <th>Rate (Rs.)</th>
                      <th>Charge (Rs.)</th>
                    </tr>
                  </thead>

                  <tbody>

                    {result.breakdown.map(
                      (item, index) => (

                        <tr key={index}>

                          <td>
                            {Number(item.units).toFixed(2)}
                          </td>

                          <td>
                            {formatMoney(item.unit_rate)}
                          </td>

                          <td>
                            {formatMoney(item.charge)}
                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

          {/* Budget Planner Link */}

          <div className="bill-budget-card">

            <div className="bill-icon">
              <Wallet size={25} />
            </div>

            <div className="bill-budget-content">

              <h3>Want to reduce your electricity bill?</h3>

              <p>
                Set a monthly budget and find out how much
                electricity you can use within your budget.
              </p>

            </div>

            <Link
              to="/budget"
              className="bill-budget-button"
            >
              Plan My Budget
              <ArrowRight size={18} />
            </Link>

          </div>

        </section>

      )}

      {/* Information */}

      <div className="bill-information">

        <Info size={24} />

        <div>

          <h3>About Electricity Bill Estimation</h3>

          <p>
            Electricity bills are calculated using the
            configured Sri Lankan domestic block tariff
            and applicable fixed charges.
          </p>

          <p>
            This is an estimate. Actual bills may differ
            due to tariff revisions, billing periods,
            taxes and other applicable charges.
          </p>

        </div>

      </div>

    </div>
  );
}

export default BillEstimator;
