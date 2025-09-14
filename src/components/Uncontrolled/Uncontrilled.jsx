import React, { useRef } from "react";
function Uncontrolled(props) {
    

    const userRef = useRef(null);
    const userRefPassword = useRef(null);

let username = "Shipra";
let password = "";
const handleForm = (e) => {
  e.preventDefault();
  username = document.getElementById("username").value;
  password = document.getElementById("password").value;
  console.log("Username:", username);
  console.log("Password:", password);
  console.log("Form submitted");
};

const handleFormRef = (e) => {
  e.preventDefault();
  console.log("Form submitted using useRef");
  const user = userRef.current.value;
  const password = userRefPassword.current.value;
  console.log("Username:", user);
  console.log("Password:", password);
//   userRef.current.focus();
}

  return (
    <div>
      <form action="" method="post">
        <input type="text" id="username" placeholder="Enter username" />
        <input type="password" id="password" placeholder="Enter password" />
        <p>{username}</p>
        <button onClick={handleForm}>Submit</button>
      </form>


      <h1>Uncontrolled component useRef</h1>
       <form action="" method="post">
        <input type="text" ref={userRef} id="useRef" placeholder="Enter username" />
        <input type="password" ref={userRefPassword} id="useRefPassword" placeholder="Enter password" />
        <p>{username}</p>
        <button onClick={handleFormRef}>Submit with ref</button>
      </form>
    </div>
  );
}
export default Uncontrolled;
