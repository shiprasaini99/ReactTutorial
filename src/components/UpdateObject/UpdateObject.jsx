import { useState } from "react";

function UpdateObject() {

    const [data, setData] = useState(
        { 
            id: 1, 
            name: "John",
            address : {
                city : "New York",
                state : "NY"
            }
         },
       
    );

    const handleName = (name) => {
        
        let tempdata = data;
        tempdata.name = name;
        setData({...tempdata});
    }

    return (
        <>
        <h1>Update Object in Array</h1>
        <input type="text" value={data.name} onChange={(e) => handleName(e.target.value)} />
        <h3>{data.name}</h3>
        <h3>{data.address.city}</h3>
        <h3>{data.address.state}</h3>

    </>
    )
}
export default UpdateObject;