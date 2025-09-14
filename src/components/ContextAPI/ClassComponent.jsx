import StudentComponent from "./Student";

function ClassComponent(){

    return(
        <div style={{backgroundColor: "#f1c235ff", padding: "20px", borderRadius: "8px", margin: "20px"}}>
            <h2>Class Component</h2>
            <StudentComponent />
        </div>
    )
}
export default ClassComponent;