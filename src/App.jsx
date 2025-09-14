import { useState } from "react";
import "./App.css";
import Login from "./components/Routing/Login";
import Toggle from "./components/CustomHooks/Toggle";
import College from "./components/College";
import User from "./components/User";
import Wrapper from "./components/Wrapper";
import Form from "./components/Form";
import Clock from "./components/Clock";
import CollegeData from "./components/CollegeData";
import collegeData from "./data/collegeData.json";
import Hooks from "./components/Hooks/Hooks";
import HooksParent from "./components/Hooks/HooksParent";
import Ref from "./components/Hooks/Ref";
import Uncontrolled from "./components/Uncontrolled/Uncontrilled";
import UserPass from "./components/PassComponentFunction/UserPass";
import Transition from "./components/Hooks/useTransitionHook";
import DerivedState from "./components/DerivedState/DerivedState";
import SharingState from "./components/SharingState/SharingState";
import UpdateObject from "./components/UpdateObject/UpdateObject";
import CollegeComponent from "./components/ContextAPI/College";
import ClassComponent from "./components/ContextAPI/ClassComponent";
import { SubjectContext } from "./components/ContextAPI/ContextData";
import { BrowserRouter, Link, Route, Routes } from "react-router";

function App() {
let name = "Shipra Saini";
let user1 = {
  name: 'Shipra',
  id : 101
}
let user2 = {
  name: 'Tarang',
  id : 102
}

const displayName = (name) => {
  alert(`Hello, I am ${name}`);
}

const getUsername = (name) => {
  alert(`Username is ${name}`);
}

const [subject, setSubject] = useState("Maths");
const collegeNames = ["IIT", "NIT", "IIIT", "BHU", "VIT"];
  return (
    <>

<BrowserRouter>
<Link to="/">Login</Link> | {" "}
<Link to="/hooks">Hooks</Link> | {" "}
<Link to="/clock">Clock</Link> | {" "}
<Link to="/toggle">Toggle</Link>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/hooks" element={<Hooks />} />
      <Route path="/clock" element={<Clock />} />
      <Route path="*" element={<Toggle />} />
    </Routes>
</BrowserRouter>




    {/* <div style={{backgroundColor: "#d0b2dcff", padding: "20px", borderRadius: "8px", margin: "20px"}}>
    <SubjectContext.Provider value={subject}>
    <h1>Context API</h1>
    <select value={subject} onChange={(e) => setSubject(e.target.value)}>
      <option value="Maths">Select Subject</option>
      <option value="Science">Science</option>
      <option value="English">English</option>
      <option value="History">History</option>
      <option value="Geography">Geography</option>
      <option value="Computer Science">Computer Science</option>
    </select>

    <button onClick={() => setSubject("")}>Clear Subject</button>
    <CollegeComponent />

    </SubjectContext.Provider>
    
    </div> */}
    {/* <Transition /> */}

    {/* <DerivedState /> */}
    {/* <SharingState /> */}
    {/* <UpdateObject /> */}
    {/* <Toggle /> */}
  {/* <Form/> */}
  {/* <Clock /> */}

    {/* <Wrapper color="orange">
      <h1>Everyone</h1>
    </Wrapper>

    <Wrapper>
      <h1>Hiii</h1>
    </Wrapper> */}
      {/* <Toggle user={user1} /> */}
      {/* <Toggle user={user2} /> */}
      {/* <College college={collegeNames} /> */}

      {/* <User name="Shipra Saini" /> */}

      {/* <h1>College Data</h1> */}
      {/* <CollegeData collegeData={collegeData} /> */}


      {/* <HooksParent /> */}

      {/* <Ref /> */}
      {/* <Uncontrolled /> */}

      {/* <h1>Call parent fn from child component</h1> */}
      {/* <UserPass displayName={displayName} name={"Tarang"} getUsername={getUsername} /> */}
    </>
  );
}

export default App;
