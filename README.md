# Loan EMI Calculator
![EMI calculator screenshot](screenshot.png)

A small React web app that calculates the monthly EMI and total interest for a loan.

## Run locally

    npm install
    npm run dev
    npm test

`npm test` runs 12 unit tests covering the EMI maths and the validation rules.

## Formula

EMI = P × r × (1+r)^n / ((1+r)^n − 1)

- P = loan amount
- r = annual rate / 12 / 100 (monthly rate)
- n = tenure in months

At 0% interest the formula would divide by zero, so EMI = P / n.

## Example

₹10,00,000 at 10% for 10 years gives an EMI of about ₹13,215.07 and total interest of about ₹5,85,808.

## Validation rules

- Amount: digits only, ₹1,000 to ₹10,00,00,000
- Rate: 0 to 50%, decimals allowed
- Tenure: whole number, 1 to 360 months (30 years)
- Rejects empty, negative, text and exponent input such as 1e5

I chose these limits to match typical real-world loans and to catch typing mistakes. The minimum amount of ₹1,000 and maximum of ₹10 crore cover small personal loans up to large home loans, and anything outside that range is more likely a typo (like an extra zero). The rate is capped at 50% because rates above that are unrealistic and would usually mean a wrong entry, while 0% is allowed for interest-free loans. Tenure is limited to 360 months (30 years) because that is the longest common home-loan term in India, and it must be a whole number because EMIs are paid in whole months.

## Design decisions

- Calculation (emi.js) and validation (validate.js) are plain functions with no React, so they are easy to unit test.
- Rounding happens only when displaying, to avoid accumulated error.
- Results show only when all inputs are valid.

## Assumptions

Monthly compounding, reducing-balance method, no processing fees or taxes.

## With more time

Amortization table, a chart of principal vs interest, sliders.