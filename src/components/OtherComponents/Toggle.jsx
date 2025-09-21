import { useState } from "react";

function Toggle({user}) {
  const [show, setShow] = useState(true);

  return (
    <>
      <h1>{user.name}</h1>
      <button  onClick={() => setShow(!show)}>Toggle</button>
      {show ? <h1>{user.name}</h1> : <h1>Guest User</h1>}
      
    </>
  );
}

export default Toggle;
