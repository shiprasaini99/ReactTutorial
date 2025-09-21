import { useState } from "react";
import CheckBox from "./CheckBox";
import { useFormStatus } from "react-dom";

function Form() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");

    const handleOnChange = (e) => {
        e.preventDefault();
        // if(e.target.value.length >= 15){
        //     setUsername(e.target.value);
        // }
        setUsername(e.target.value);
        console.log(username);
    }

    const handleEmail = (e) => {
        e.preventDefault();
        setEmail(e.target.value);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        await new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve("Form submitted successfully");
            }, 2000);
        });
       console.log("Submitted");
       
    }

     const CustomerForm  = () => {
        const {pending} = useFormStatus();
        console.log("Pending ", pending);
        
         

        return (
             <form onSubmit={handleSubmit} >
            <label htmlFor="username">Username: </label>
            <input type="text" id="username" placeholder="Enter your username" onChange={handleOnChange} value={username} />

            <br />

            <label htmlFor="password">Password: </label>
            <input type="password" id="password" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)}  value={password}/>
            <br />
            <label htmlFor="email">Email: </label>
            <input type="email" id="email" placeholder="Enter your email" value={email} onChange={handleEmail}  />
            <br />
            <h1>{username}</h1>
            <h1>{password}</h1>
            <h1>{email}</h1>
            {/* <CheckBox /> */}
            {/* <button type="submit" onClick={() => alert("Form submitted")}>Submit</button> */}
             <button disabled={pending} type="submit" >{pending ? "Submitting..." : "Submit"}</button>
            <br />
            <br />
            {/* <button onClick={() => {
                setUsername("");
                setPassword("");
                setEmail("");
            }}>Clear</button> */}
        </form>
        )

    }

    return (
        <>
        <CustomerForm />
        </>
    )
}

export default Form;