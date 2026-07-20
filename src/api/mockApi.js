import usersSeed from "../data/users.json";
import {
  revenueByMonth,
  planDistribution,
  summaryStats,
  recentActivity,
} from "../data/metrics.js";

const NETWORK_DELAY_MS = 450;
let users = [...usersSeed];

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function simulateRequest(payload, { failRate = 0 } = {}) {
  await wait(NETWORK_DELAY_MS);
  if (Math.random() < failRate) {
    throw new Error("Request failed. The server did not respond.");
  }
  return payload;
}

// --- Auth -------------------------------------------------------------

const CREDENTIALS = { email: "admin@meridianco.com", password: "demo1234" };

export async function login({ email, password }) {
  await wait(NETWORK_DELAY_MS);
  if (email !== CREDENTIALS.email || password !== CREDENTIALS.password) {
    throw new Error("Invalid email or password.");
  }
  return {
    token: "token-" + Date.now(),
    user: { name: "Hannah Becker", email, role: "Admin" },
  };
}

// --- Users --------------------------------------------------------------

export async function fetchUsers({ search, role, status } = {}) {
  let result = [...users];

  if (search) {
    const term = search.trim().toLowerCase();
    result = result.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term),
    );
  }
  if (role && role !== "All") {
    result = result.filter((user) => user.role === role);
  }
  if (status && status !== "All") {
    result = result.filter((user) => user.status === status);
  }

  return simulateRequest(result);
}

export async function fetchUserById(id) {
  return simulateRequest(users.find((user) => user.id === id) ?? null);
}

export async function updateUserStatus(id, status) {
  users = users.map((user) => (user.id === id ? { ...user, status } : user));
  return simulateRequest(
    users.find((user) => user.id === id),
    { failRate: 0.05 },
  );
}

export async function deleteUser(id) {
  users = users.filter((user) => user.id !== id);
  return simulateRequest({ success: true });
}

// --- Metrics --------------------------------------------------------------

export async function fetchDashboardMetrics() {
  return simulateRequest({
    summaryStats,
    revenueByMonth,
    planDistribution,
    recentActivity,
  });
}
