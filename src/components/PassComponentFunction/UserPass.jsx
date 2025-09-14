import React from 'react';

const UserPass = ({displayName, name, getUsername}) => {
    return (
        <div>
            <h2>User Password Component</h2>
            <button onClick={() => displayName(name)}>Display Name</button>
            <button onClick={() => getUsername(name)}>Get Username</button>
        </div>
    );
};

export default UserPass;