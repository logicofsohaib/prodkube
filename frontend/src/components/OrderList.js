import React, { useEffect, useState } from 'react';
import axios from 'axios';

function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get('/api/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => console.error('Error fetching orders:', err));
  }, []);

  return (
    <div>
      <ul>
        {orders.map((order, index) => (
          <li key={order._id || index}>
            {order._id || `Order ${index + 1}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OrderList;
