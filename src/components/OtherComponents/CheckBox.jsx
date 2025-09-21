import { useState } from "react";

function CheckBox() {
  const [skills, setSkills] = useState(["Node", "React"]);
  const [gender, setGender] = useState("female");
  const [city, setCity] = useState("mumbai");
  const handleSkills = (e) => {
    if (e.target.checked) {
      setSkills([...skills, e.target.value]);
    } else {
      setSkills(skills.filter((skill) => skill !== e.target.value));
    }
  };

  return (
    <>
      <h3>Select your skills</h3>
      <input type="checkbox" id="php" value="PHP" onChange={handleSkills} />
      <label htmlFor="php">PHP</label>
      <br />
      <br />
      <input
        type="checkbox"
        id="javascript"
        value="JavaScript"
        onChange={handleSkills}
      />
      <label htmlFor="javascript">JavaScript</label>
      <br />
      <br />
      <input
        type="checkbox"
        id="python"
        value="Python"
        onChange={handleSkills}
      />
      <label htmlFor="python">Python</label>
      <br />
      <br />
      <p>{skills.join(", ")}</p>
      <h2>Select Gender : {gender}</h2>
      <input
        type="radio"
        name="gender"
        id="male"
        checked={gender === "male"}
        value={"male"}
        onChange={(e) => setGender(e.target.value)}
      />{" "}
      <label htmlFor="male">Male</label>
      <input
        type="radio"
        name="gender"
        id="female"
        checked={gender === "female"}
        value={"female"}
        onChange={(e) => setGender(e.target.value)}
      />{" "}
      <label htmlFor="female">Female</label>
      <h2>Selected Gender : {gender}</h2>
      <br />
      <br />
      <h3>Select City</h3>
      <select onChange={(e) => setCity(e.target.value)} name="city" id="city" defaultValue={"mumbai"}>
        <option value="noida">Noida</option>
        <option value="mumbai">Mumbai</option>
        <option value="pune">Pune</option>
      </select>

        <h2>Selected City : {city}</h2>
      <br />
      <br />
    </>
  );
}
export default CheckBox;
