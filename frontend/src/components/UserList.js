import React, { useEffect, useState } from 'react';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get('/api/users')
      .then((res) => setUsers(res.data))
      .catch((err) => console.error('Error fetching users:', err));
  }, []);

  return (
    <div>
      <ul>
        {users.map((user, index) => (
          <li key={user._id || index}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
