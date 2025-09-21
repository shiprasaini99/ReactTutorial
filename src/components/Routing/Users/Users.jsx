import { Link } from "react-router";

function Users () {
const userData = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
]
    return (
        <>
        <h1>Users List Page</h1>
        <p>This is the users list page.</p>
        <ul>{userData.map((item) => (
            <li key={item.id}><Link to={`/users/${item.id}/${item.name}`}>{item.name}</Link></li>
        ))}</ul>
        </>
    )
}

export default Users;