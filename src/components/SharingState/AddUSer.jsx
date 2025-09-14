import { useState } from "react";

function AddUser({ onAdd }) {
    

    return (
        <div>
           <h1>Add User</h1>
           <input type="text" onChange={(e) => onAdd(e.target.value)} placeholder="Enter user name" />
           <hr />
        </div>
    );
}

export default AddUser;