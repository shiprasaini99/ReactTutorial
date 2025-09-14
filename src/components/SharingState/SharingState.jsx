import { useState } from "react";
import AddUser from "./AddUSer";
import DisplayUser from "./DisplayUser";

function SharingState() {
   
const [userName, setUserName] = useState("");
    return (
        <div>
           <AddUser onAdd={setUserName}  />
           <DisplayUser userName={userName} />
        </div>
    );
}

export default SharingState;
