import { useEffect, useState } from "react";
import HookProps from "./HookProps";

function Hooks () {
const [counter, setCounter] = useState(0);
const [data, setData] = useState("");
const [show, setShow] = useState(true);
function callOnce(){
    console.log("Called once");
   }

   function counterChanged(){
    console.log("Counter changed", counter);
   }
   
   useEffect(() => {
    //    callOnce();
    //    counterChanged();
    console.log("Component Mounted");
    
   },[])
    useEffect(() => {
    console.log("Update Phase only - Component Updated");

   },[counter,data])

useEffect(() => {
    return () => {
        console.log("Component Unmounted");
    }}, [])


    return (
        <div>
            <h1>useEffect Hook</h1>

           
            <button onClick={() => setCounter(counter + 1)}>Counter</button>
            <button onClick={() => setData("New Data")}>Update Data</button>
           {/* <HookProps counter={counter} data={data} /> */}
           {show && <HookProps counter={counter} data={data} />}
            <button onClick={() => setShow(!show)}>Toggle HookProps</button>
        </div>
    )
}

export default Hooks;