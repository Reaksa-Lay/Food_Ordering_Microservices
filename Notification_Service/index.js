const express = require('express');
const app = express();
app.use(express.json());

const PORT = 5004;

// 1. SEND NOTIFICATION API
app.post('/sendnotification', (req, res) => {
  console.log("POST /sendnotification called with body:", req.body);

  const { orderId, status, message } = req.body;

  // Just demonstrating that the notification "was sent"
  console.log(`Notification sent to user -> Order: ${orderId}, Status: ${status}, Message: ${message}`);

  res.status(200).json({
    message: "Notification sent to the user successfully",
    orderId,
    status,
    notificationText: message
  });
});

app.listen(PORT, () => {
  console.log(`Notification Microservice running on http://localhost:${PORT}`);
});
