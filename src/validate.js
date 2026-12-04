const NUMBER = /^\d+(\.\d+)?$/;

export function validate({ amount, rate, tenure, unit }) {
  const errors = {};

  if (!NUMBER.test(amount)) {
    errors.amount = "Enter a valid amount";
  } else if (+amount < 1000 || +amount > 100000000) {
    errors.amount = "Amount must be between ₹1,000 and ₹10,00,00,000";
  }

  if (!NUMBER.test(rate)) {
    errors.rate = "Enter a valid rate";
  } else if (+rate > 50) {
    errors.rate = "Rate must be between 0% and 50%";
  }

  if (!/^\d+$/.test(tenure)) {
    errors.tenure = "Enter a whole number";
  } else {
    const months = unit === "years" ? +tenure * 12 : +tenure;
    if (months < 1 || months > 360) {
      errors.tenure = "Tenure must be 1 to 360 months (30 years)";
    }
  }

  return errors;
}