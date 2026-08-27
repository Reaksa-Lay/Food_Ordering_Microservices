// ============================================
// ORDER MICROSERVICE
// ============================================
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const PORT = 5002;

// URLs of the other microservices
const PAYMENT_SERVICE_URL = "http://localhost:5003/paymentprocess";
const NOTIFICATION_SERVICE_URL = "http://localhost:5004/sendnotification";

// Dummy in-memory "database" of orders
let orders = [];
let orderIdCounter = 1;

// 1. ADD ORDER API
// Flow: User -> Order API -> Payment API -> Order API -> Notification API -> User
app.post('/addorder', async (req, res) => {
  console.log("POST /addorder called with body:", req.body);

  const { customerName, item, amount } = req.body;

  const newOrder = {
    orderId: orderIdCounter++,
    customerName,
    item,
    amount,
    status: "Pending"
  };
  orders.push(newOrder);

  try {
    // Step 1: Order API calls Payment API
    const paymentResponse = await axios.post(PAYMENT_SERVICE_URL, {
      orderId: newOrder.orderId,
      amount: newOrder.amount
    });

    const paymentResult = paymentResponse.data; // { status: "Success" / "Failure", ... }
    newOrder.status = paymentResult.status === "Success" ? "Confirmed" : "Payment Failed";

    // Step 2: Based on payment result, Order API calls Notification API
    const notificationMessage =
      paymentResult.status === "Success"
        ? `Hi ${customerName}, your order #${newOrder.orderId} was placed successfully!`
        : `Hi ${customerName}, payment for order #${newOrder.orderId} failed. Please try again.`;

    const notificationResponse = await axios.post(NOTIFICATION_SERVICE_URL, {
      orderId: newOrder.orderId,
      status: paymentResult.status,
      message: notificationMessage
    });

    // Step 3: Order API responds back to the User
    res.status(200).json({
      message: "Order processed",
      order: newOrder,
      paymentResult,
      notificationResult: notificationResponse.data
    });

  } catch (error) {
    console.error("Error while processing order:", error.message);
    res.status(500).json({
      message: "Something went wrong while processing the order",
      error: error.message
    });
  }
});

// 2. VIEW ORDER API
app.get('/vieworder', (req, res) => {
  console.log("GET /vieworder called");
  res.status(200).json({
    message: "List of all orders",
    data: orders
  });
});

// 3. CANCEL ORDER API
app.delete('/cancelorder/:id', (req, res) => {
  console.log("DELETE /cancelorder called for id:", req.params.id);
  const orderId = parseInt(req.params.id);
  const order = orders.find(o => o.orderId === orderId);

  if (!order) {
    return res.status(404).json({ message: `Order ${orderId} not found` });
  }

  order.status = "Cancelled";
  res.status(200).json({
    message: `Order ${orderId} has been cancelled`,
    data: order
  });
});

app.listen(PORT, () => {
  console.log(`Order Microservice running on http://localhost:${PORT}`);
});
