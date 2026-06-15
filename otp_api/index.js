const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Utility function to generate random 6-digit OTP
function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// API endpoint
app.post('/send-otp', (req, res) => {
  const { mobile } = req.body;

  if (!mobile) {
    return res.status(400).json({ error: 'Mobile number is required' });
  }

  const otp = generateOtp();

  // Normally you would send OTP via SMS provider here
  console.log(`Generated OTP for ${mobile}: ${otp}`);

  res.json({
    mobile,
    otp,
    message: `OTP generated successfully for ${mobile}`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`OTP API running on http://localhost:${PORT}`);
});

