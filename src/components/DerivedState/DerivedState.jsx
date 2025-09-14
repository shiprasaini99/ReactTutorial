import { useState } from "react";

function DerivedState() {
   const [users, setUsers] = useState([]);
   const [user, setUser] = useState('');

   const handleAddUser = () => {
        setUsers([...users, user]);
        setUser('');
        console.log(users);
   }

   const totalUsers = users.length
    return (
        <div>
            <h2>Total User : {totalUsers}</h2>
            <h2>Last User : {users[users.length - 1]}</h2>
            <h2>Unique total user : {new Set(users).size}</h2>

            <input type="text" onChange={(e) => setUser(e.target.value)} />
            <button onClick={handleAddUser}>Add User</button>
            <h4>{users.map((user, index) => <div key={index}>{user}</div>)}</h4>
        </div>
    );
}

export default DerivedState;
