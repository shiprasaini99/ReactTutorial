import { useState } from "react";

function Login () {
    let [count, setCounter] = useState(0);
    let [decrease, setDecrease] = useState(0);

    const handleClick = (name) =>{
        count +=1;
        setCounter(count);
        console.log(count);
        
    }

    const handleDecrease = () =>{
        decrease-=1;
        setDecrease(decrease);
        console.log(decrease);
        
    }

    return (
        <>
        <button type="sumit" onClick={handleClick}>Login</button>
        {/* <h1>{count}</h1> */}
        <button type="submit" onClick={handleDecrease}>Logout</button>
        <h1>{decrease}</h1>
        </>
    )
}

export default Login;