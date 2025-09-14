import { use, useEffect, useState } from "react";

function Clock () {
     const [time, setTime] = useState(0);
        const [color, setColor] = useState("yellow");

     useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString())
        }, 1000)
    }, []);
    return (
        <>
        <select onChange={(e) => setColor(e.target.value)} name="" id="">
            <option value="yellow">Yellow</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
            <option value="red">Red</option>
            <option value="orange">Orange</option>
        </select>
        <h1 style={{ color: color }}>The current time is: {time}</h1>
        </>
    )
}



export default Clock;