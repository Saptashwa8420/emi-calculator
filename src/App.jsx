import { useState } from "react";
import { calculateEmi } from "./emi";
import { validate } from "./validate";
import "./App.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function App() {
  const [form, setForm] = useState({
    amount: "",
    rate: "",
    tenure: "",
    unit: "years",
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const errors = validate(form);
  const touched = Object.values(form).some((v) => v !== "");
  const isValid = Object.keys(errors).length === 0;

  let result = null;
  if (isValid) {
    const months = form.unit === "years" ? +form.tenure * 12 : +form.tenure;
    result = calculateEmi(+form.amount, +form.rate, months);
  }

  const field = (name, label, placeholder) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        value={form[name]}
        onChange={update}
        placeholder={placeholder}
        inputMode="decimal"
        aria-invalid={touched && !!errors[name]}
      />
      {touched && errors[name] && (
        <span className="error" role="alert">
          {errors[name]}
        </span>
      )}
    </div>
  );

  return (
    <main className="card">
      <h1>Loan EMI Calculator</h1>
      {field("amount", "Loan amount (₹)", "e.g. 1000000")}
      {field("rate", "Interest rate (% per year)", "e.g. 10")}
      {field("tenure", "Tenure", "e.g. 10")}
      <select
        name="unit"
        value={form.unit}
        onChange={update}
        aria-label="Tenure unit"
      >
        <option value="years">Years</option>
        <option value="months">Months</option>
      </select>

      {result && (
        <section className="result" aria-live="polite">
          <p>Monthly EMI: <strong>{inr.format(result.emi)}</strong></p>
          <p>Total interest: <strong>{inr.format(result.totalInterest)}</strong></p>
          <p>Total payment: <strong>{inr.format(result.totalPayment)}</strong></p>
        </section>
      )}
    </main>
  );
}