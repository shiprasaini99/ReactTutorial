import { Link } from "react-router";

function ErrorPage () {

    return (
        <div style={{textAlign: "center", marginTop: "50px"}}>
        <h1>404! Not Found</h1>
        <h3>The page you are looking for does not exist.</h3>
        <Link to="/">Go to Home Page</Link>
        <div>
        <img src="https://media.istockphoto.com/id/1011853308/vector/page-not-found.jpg?s=612x612&w=0&k=20&c=pS_I2TmBhXl7aaOW-0iGo_DgFj6xrSn82I7CwmXUwL4=" height='100%' alt="" />

        </div>

        </div>
    )
}

export default ErrorPage;