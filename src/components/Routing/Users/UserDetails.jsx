import { Link, useParams } from "react-router";

function UserDetails() {
  const paramData = useParams();
  console.log(paramData.id);

  return (
    <>
      <h1>UserDetails Page</h1>
      <h2>User id is : {paramData.id}</h2>
      <Link to="/users">Back to Users List</Link>
    </>
  );
}

export default UserDetails;
