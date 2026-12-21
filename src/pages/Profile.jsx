import { useState } from "react";
import { UserRound, Wallet, Target, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/Profile.css";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({name: user.name, monthlyBudget: user.monthlyBudget, savingTarget: user.savingTarget});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  function change(e) {
    setForm(old => ({...old, [e.target.name]: e.target.value}));
    setMessage(""); setError("");
  }
  function save(e) {
    e.preventDefault(); setError(""); setMessage("");
    if (!form.name.trim() || form.monthlyBudget === "" || form.savingTarget === "" || !Number.isFinite(Number(form.monthlyBudget)) || Number(form.monthlyBudget) < 0 || !Number.isFinite(Number(form.savingTarget)) || Number(form.savingTarget) < 0 || Number(form.savingTarget) > 100) {
      setError("Enter a valid name, budget and saving target (0–100%)."); return;
    }
    try { updateProfile(form); setMessage("Profile updated successfully."); } catch (err) { setError(err.message); }
  }
  return <section className="se-profile">
    <header className="se-profile-hero"><div><h1>My Profile</h1><p>Manage your account and energy preferences.</p></div><UserRound size={36}/></header>
    <div className="se-profile-card se-profile-identity"><div className="se-avatar"><UserRound size={32}/></div><div><h2>{user.name}</h2><p>{user.email}</p><small>Local demo account</small></div></div>
    <div className="se-profile-stats"><div className="se-profile-card"><Wallet size={24}/><p>Monthly Budget</p><h2>Rs. {Number(user.monthlyBudget).toLocaleString("en-LK")}</h2></div><div className="se-profile-card"><Target size={24}/><p>Energy Saving Target</p><h2>{user.savingTarget}%</h2></div></div>
    <form className="se-profile-card se-profile-form" onSubmit={save}><h2>Edit Profile</h2>
      <label>Full Name<input name="name" value={form.name} onChange={change} required /></label>
      <label>Email Address<input type="email" value={user.email} readOnly /></label>
      <label>Monthly Budget (Rs.)<input name="monthlyBudget" type="number" min="0" step="0.01" value={form.monthlyBudget} onChange={change} required /></label>
      <label>Energy Saving Target (%)<input name="savingTarget" type="number" min="0" max="100" step="1" value={form.savingTarget} onChange={change} required /></label>
      {error && <p role="alert" className="se-profile-error">{error}</p>}{message && <p role="status">{message}</p>}
      <button type="submit"><Save size={18}/> Save Changes</button>
      <small>Preferences are saved in this browser. They do not automatically change the budget planner or tips.</small>
    </form>
  </section>;
}
