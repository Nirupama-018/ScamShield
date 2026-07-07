// src/app/utils/api.ts

// Update this whenever ngrok restarts
const API_BASE = "https://predispositional-emelda-nonaromatic.ngrok-free.dev";

// Required for ngrok free tier
const defaultHeaders = {
  "Content-Type": "application/json",
  "ngrok-skip-browser-warning": "true"
};

export async function analyzeWithAI(message: string) {
  const response = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    headers: defaultHeaders,
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    throw new Error(`AI Service failed: ${response.status}`);
  }

  return response.json();
}

export async function reportToRadar(payload: any) {
  const response = await fetch(`${API_BASE}/api/scam_reports`, {
    method: "POST",
    headers: defaultHeaders,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Radar Service failed: ${response.status}`);
  }

  return response.json();
}

export async function fetchRadarAggregate() {
  const response = await fetch(`${API_BASE}/api/scam_reports/aggregate`, {
    headers: defaultHeaders
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch aggregate data: ${response.status}`);
  }

  return response.json();
}