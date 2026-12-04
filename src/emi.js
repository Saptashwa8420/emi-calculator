export function calculateEmi(principal, annualRatePercent, months) {
  const r = annualRatePercent / 12 / 100;

  let emi;
  if (r === 0) {
    emi = principal / months;
  } else {
    const factor = Math.pow(1 + r, months);
    emi = (principal * r * factor) / (factor - 1);
  }

  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}