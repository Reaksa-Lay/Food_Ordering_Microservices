// ============================================
// PAYMENT MICROSERVICE
// ============================================
const express = require('express');
const app = express();
app.use(express.json());

const PORT = 5003;

// 1. PAYMENT PROCESS API
app.post('/paymentprocess', (req, res) => {
  console.log("POST /paymentprocess called with body:", req.body);

  const { orderId, amount } = req.body;

  // Simple simulated logic: randomly decide Success or Failure
  const isSuccess = Math.random() > 0.9; // 90% chance of success

  if (isSuccess) {
    res.status(200).json({
      status: "Success",
      message: `Payment of ${amount} for order ${orderId} was successful`,
      transactionId: "TXN" + Date.now()
    });
  } else {
    res.status(200).json({
      status: "Failure",
      message: `Payment of ${amount} for order ${orderId} failed`,
      transactionId: null
    });
  }
});

app.listen(PORT, () => {
  console.log(`Payment Microservice running on http://localhost:${PORT}`);
});
