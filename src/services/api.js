
const API_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, method = "GET", data = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      "ngrok-skip-browser-warning": "true",
    },
  };

  if (data !== null) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(
    `${API_URL}${endpoint}`,
    options
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || result.error || "API request failed."
    );
  }

  return result;
}

// Check backend connection
export function checkHealth() {
  return request("/api/health");
}

// Generate electricity prediction
export function generatePrediction(
  consumption,
  lastDate,
  days
) {
  return request("/api/predict", "POST", {
    consumption: consumption,
    last_date: lastDate,
    days: days,
  });
}

// Calculate electricity bill
export function calculateBill(units) {
  return request("/api/bill", "POST", {
    consumption: Number(units),
  });
}

// Get Sri Lankan tariff details
export function getTariff() {
  return request("/api/tariff");
}

// Get model performance
export function getModelPerformance() {
  return request("/api/model-performance");
}

// Analyze monthly energy budget
export function analyzeBudget(budget, consumption) {
  return request("/api/budget", "POST", {
    budget: Number(budget),
    consumption: Number(consumption),
  });
}
