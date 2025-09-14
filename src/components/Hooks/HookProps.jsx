import { use, useEffect } from "react";

function HookProps (props) {

    function logProps(){
        console.log("Counter changed", props);
    }
    function logData(){
        console.log("Data changed", props.data);
    }
    // logProps();
    // logData();

    // useEffect(() => {
    //     logProps();
    // }, [props.counter]);

    // useEffect(() => {
    //     logData();
    // }, [props.data]);

    useEffect(() => {
    // Mount logic (optional)
    return () => {
      console.log("HookProps Unmounted");
    };
  }, []);

    return (
        <div>
            <h1>Counter Value in Child Component: {props.counter}</h1>
            <h1>Data Value in Child Component: {props.data}</h1>
        </div>
    )
}
export default HookProps;