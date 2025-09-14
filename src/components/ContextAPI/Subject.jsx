import { useContext } from "react";
import { SubjectContext } from "./ContextData";

function SubjectComponent(){
    const subject = useContext(SubjectContext);
    console.log(subject);
    return(
        <div style={{backgroundColor: "#f1354eff", padding: "20px", borderRadius: "8px", margin: "20px"}}>
            <h2>Subject Component</h2>
            <p>{subject}</p>
        </div>
    )
}
export default SubjectComponent;