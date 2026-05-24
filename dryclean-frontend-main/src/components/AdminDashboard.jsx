import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:8080/api/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3">Order ID</th>
            <th className="p-3">Customer Name</th>
            <th className="p-3">Service Type</th>
            <th className="p-3">Status</th>
            <th className="p-3">Payment ID</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr key={order.id} className="text-center border-b">
              <td className="p-3">{order.id}</td>
              <td className="p-3">{order.customerName}</td>
              <td className="p-3">{order.serviceType}</td>
              <td className="p-3">{order.status}</td>
              <td className="p-3">{order.paymentId || "Not Paid"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
