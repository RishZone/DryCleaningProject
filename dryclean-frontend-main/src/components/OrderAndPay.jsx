import React, { useState } from "react";
import axios from "axios";

// ✅ Step 1: Function to dynamically load Razorpay script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    // Don't load twice if already loaded
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const OrderAndPay = ({ cart }) => {
  const [name, setName] = useState("");
  const [service, setService] = useState("Dry Clean");
  const [loading, setLoading] = useState(false); // ✅ loading state

  const totalAmount = Object.entries(cart).reduce((sum, [item, qty]) => {
    const priceMap = {
      "Shirt & Pant": 150,
      "Kurta Pajama": 200,
      "Coat": 300,
      "Half Jacket": 250,
      "Coat & Pant": 500,
      "Coat, Pant & Jacket": 700,
      "Sherwani": 600,
      "Blanket (Single)": 400,
      "Double Blanket": 700,
      "Jersey/Sweater": 150,
      "Single Quilt (Rajai)": 500,
      "Lehenga (3-Piece)": 1000,
      "Carpet": 1500,
      "Shirt Steam": 11,
      "T-Shirt Steam": 10,
      "Trousers / Jeans Steam": 12,
      "Dress/Frock Steam": 20,
      "Kurta Steam": 20,
      "Jumpsuit Steam": 15,
      "Shorts Steam": 11,
      "Coat / Blazer Steam": 50,
      "Shirt": 50,
      "Trousers": 60,
      "Blanket": 200,
      "Suit": 300,
      "Jeans": 70,
      "Jacket": 150,
      "Saree": 100,
      "Curtains": 250,
      "Bed Sheet": 120,
    };
    return sum + (priceMap[item] || 0) * qty;
  }, 0);

  const placeOrder = async () => {
    if (!name.trim()) {
      alert("Please enter your name!");
      return;
    }

    setLoading(true);

    // ✅ Step 2: Load Razorpay script first
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert("Failed to load Razorpay. Check your internet connection.");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/orders", {
        customerName: name,
        serviceType: service,
        status: "PENDING",
      });

      const order = res.data;
      handlePayment(order.id);
    } catch (error) {
      console.error("Order creation failed:", error);
      alert("❌ Failed to create order. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = (orderId) => {
    const options = {
      key: "rzp_test_Sh33ArgWRDcdaS",
      amount: totalAmount * 100,
      currency: "INR",
      name: "DryCleanPro",
      description: "Dry Cleaning Payment",
      handler: async (response) => {
        try {
          await axios.post(
            `http://localhost:8080/api/orders/pay/${orderId}?paymentId=${response.razorpay_payment_id}`
          );
          alert("✅ Payment Successful and Order Marked as PAID!");
        } catch (err) {
          alert("Payment done but failed to update order. Contact support.");
        }
      },
      prefill: {
        name: name,
      },
      theme: {
        color: "#3399cc",
      },
      modal: {
        ondismiss: () => {
          console.log("Payment popup closed by user");
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Place an Order & Pay</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 border rounded mb-4 w-full"
      />

      <select
        value={service}
        onChange={(e) => setService(e.target.value)}
        className="p-2 border rounded mb-4 w-full"
      >
        <option value="Dry Clean">Dry Clean</option>
        <option value="Ironing">Ironing</option>
        <option value="Laundry">Laundry</option>
      </select>

      <div className="mb-4">
        <h3 className="text-xl font-semibold mb-2">Items in Cart:</h3>
        <ul className="list-disc ml-6">
          {Object.entries(cart).map(([item, qty]) => (
            <li key={item}>{item} × {qty}</li>
          ))}
        </ul>
      </div>

      <p className="text-lg font-bold mb-4">Total: ₹{totalAmount}</p>

      <button
        onClick={placeOrder}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        disabled={totalAmount === 0 || !name.trim() || loading}
      >
        {loading ? "Processing..." : `Order & Pay ₹${totalAmount}`}
      </button>
    </div>
  );
};

export default OrderAndPay;