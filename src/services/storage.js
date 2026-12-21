const STORAGE_KEY =
  "smartenergy_latest_prediction";

const MONTHLY_STORAGE_KEY =
  "smartenergy_latest_monthly_prediction";

const HISTORY_KEY =
  "smartenergy_prediction_history";

const CONSUMPTION_KEY =
  "smartenergy_personal_consumption";

// Read saved data safely

function readStorage(key, fallback = null) {
  try {
    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : fallback;

  } catch (error) {
    console.error("Storage read error:", error);
    return fallback;
  }
}

// Save latest prediction

export function saveLatestPrediction(data) {
  try {

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );

    // Save latest 30-day prediction separately

    if (data?.result?.forecast?.length === 30) {

      localStorage.setItem(
        MONTHLY_STORAGE_KEY,
        JSON.stringify(data)
      );

    }

    // Save prediction history

    savePredictionHistory(data);

    // Save actual user consumption

    savePersonalConsumption(
      data.input_consumption,
      data.last_date
    );

    return true;

  } catch (error) {

    console.error("Storage error:", error);
    return false;

  }
}

// Get latest prediction

export function getLatestPrediction() {

  return readStorage(STORAGE_KEY);

}

// Get latest monthly prediction

export function getLatestMonthlyPrediction() {

  const monthly = readStorage(
    MONTHLY_STORAGE_KEY
  );

  if (monthly?.result?.forecast?.length === 30) {
    return monthly;
  }

  const latest = getLatestPrediction();

  if (latest?.result?.forecast?.length === 30) {
    return latest;
  }

  return null;
}

// Get prediction history

export function getPredictionHistory() {

  const history = readStorage(HISTORY_KEY, []);

  return Array.isArray(history) ? history : [];
}

// Save prediction history

function savePredictionHistory(data) {

  const history = getPredictionHistory();

  const forecast = data?.result?.forecast || [];

  const totalConsumption = forecast.reduce(
    (sum, item) =>
      sum + Number(item.consumption),
    0
  );

  const record = {

    id: crypto.randomUUID(),

    created_at:
      data.created_at || new Date().toISOString(),

    last_date: data.last_date,

    prediction_days: Number(
      data.prediction_days || forecast.length
    ),

    input_consumption: data.input_consumption,

    total_consumption: totalConsumption,

    average_daily_kwh:
      forecast.length > 0
        ? totalConsumption / forecast.length
        : 0,

    estimated_bill:
      forecast.length === 30
        ? data.result?.estimated_bill ?? null
        : null,

    forecast: forecast

  };

  history.unshift(record);

  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(history)
  );

}

// Get personal consumption records

export function getPersonalConsumption() {

  const records = readStorage(
    CONSUMPTION_KEY,
    []
  );

  return Array.isArray(records) ? records : [];
}

// Save personal daily consumption

function savePersonalConsumption(
  consumption,
  lastDate
) {

  if (
    !Array.isArray(consumption) ||
    consumption.length !== 7 ||
    !lastDate
  ) {
    return;
  }

  const endDate = new Date(
    `${lastDate}T00:00:00Z`
  );

  if (Number.isNaN(endDate.getTime())) {
    return;
  }

  const records = getPersonalConsumption();

  const recordMap = new Map(
    records.map((item) => [
      item.date,
      item
    ])
  );

  consumption.forEach((value, index) => {

    const units = Number(value);

    if (!Number.isFinite(units) || units < 0) {
      return;
    }

    const date = new Date(endDate);

    date.setUTCDate(
      endDate.getUTCDate() - (6 - index)
    );

    const dateString = date
      .toISOString()
      .slice(0, 10);

    recordMap.set(dateString, {

      date: dateString,

      consumption: units

    });

  });

  const updatedRecords = Array.from(
    recordMap.values()
  ).sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  localStorage.setItem(
    CONSUMPTION_KEY,
    JSON.stringify(updatedRecords)
  );

}

// Delete individual prediction record

export function deletePredictionRecord(id) {

  const updatedHistory = getPredictionHistory()
    .filter((item) => item.id !== id);

  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(updatedHistory)
  );

}

// Clear prediction history

export function clearPredictionHistory() {

  localStorage.removeItem(HISTORY_KEY);

}

// Clear personal consumption history

export function clearPersonalConsumption() {

  localStorage.removeItem(CONSUMPTION_KEY);

}

// Clear latest saved predictions

export function clearLatestPrediction() {

  localStorage.removeItem(STORAGE_KEY);

  localStorage.removeItem(MONTHLY_STORAGE_KEY);

}