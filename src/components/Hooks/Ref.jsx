import { useRef } from "react";

function Ref (){


    const inputRef = useRef(null);

    const inputHandler = () => {
        console.log("inputRef", inputRef);
        inputRef.current.focus();   
        inputRef.current.style.color = "red";
        inputRef.current.placeholder = "Enter text here";
        inputRef.current.value = "Hello";
    }

    const toggleHandler = () => {
        if(inputRef.current.style.display !== "none")
            inputRef.current.style.display = "none";
        else
            inputRef.current.style.display = "inline";
    }
    return (
    <>
    <div>Ref Component</div>
    <input ref={inputRef} type="text" placeholder="Enter username"/>
    <button onClick={inputHandler}>Focus on input field</button>

    <button onClick={toggleHandler}>Toggle input field</button>
    </>
);
}
export default Ref;