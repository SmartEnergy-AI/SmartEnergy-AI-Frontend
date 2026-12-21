const USERS_KEY = "smartenergy_demo_users";
const SESSION_KEY = "smartenergy_current_user";

export const DEMO_PASSWORD = "Demo1234";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function registerUser(name, email, password) {
  const users = getUsers();
  const normalizedEmail = email.trim().toLowerCase();

  if (!name.trim() || !normalizedEmail) {
    throw new Error("Please complete all fields.");
  }

  if (password !== DEMO_PASSWORD) {
    throw new Error("Please use the demo password: Demo1234");
  }

  if (users.some((user) => user.email === normalizedEmail)) {
    throw new Error("An account already exists with this email.");
  }

  const newUser = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    monthlyBudget: 5000,
    savingTarget: 15,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return newUser;
}

export function loginUser(email, password) {
  const users = getUsers();

  const user = users.find(
    (item) => item.email === email.trim().toLowerCase()
  );

  if (!user || password !== DEMO_PASSWORD) {
    throw new Error("Invalid email or demo password.");
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(user));

  return user;
}

export function getCurrentUser() {
  return JSON.parse(
    localStorage.getItem(SESSION_KEY) || "null"
  );
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}

export function updateUserProfile(updates) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    throw new Error("Please login first.");
  }

  const updatedUser = {
    ...currentUser,
    name: updates.name.trim(),
    monthlyBudget: Number(updates.monthlyBudget),
    savingTarget: Number(updates.savingTarget),
  };

  const users = getUsers().map((user) =>
    user.id === currentUser.id ? updatedUser : user
  );

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

  return updatedUser;
}