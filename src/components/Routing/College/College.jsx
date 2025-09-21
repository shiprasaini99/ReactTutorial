import { Link, NavLink, Outlet } from "react-router";

function College () {

    return (
        <div style={{textAlign: "center", marginTop: "50px", padding: "20px", border: "2px solid black", borderRadius: "8px", width: "50%", marginLeft: "auto", marginRight: "auto", backgroundColor: "#f0f8ff", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)", fontFamily: "Arial, sans-serif", textDecoration: "none"}}>
        <h1>College Details</h1>
        <p>Here you can find all the information about various colleges.</p>
        <h3><Link to="/">Go back to homepage</Link></h3>
        <div>
            <NavLink to="student">Student</NavLink>
        </div>
        <div>
            <NavLink to="">Department</NavLink>
        </div>
         <div>
            <NavLink to="details">Details</NavLink>
        </div>

        <Outlet />
        </div>
    )
}

export default College;