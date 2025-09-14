import ClassComponent from "./ClassComponent";
import SubjectComponent from "./Subject";

function StudentComponent(){

    return(
        <div style={{backgroundColor: "#3792a2ff", padding: "20px", borderRadius: "8px", margin: "20px"}}>
            <h2>Student Component</h2>
            <SubjectComponent />
            
        </div>
    )
}
export default StudentComponent;