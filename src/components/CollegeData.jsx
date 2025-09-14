function CollegeData({ collegeData }) {
  return (
    <div>
      {collegeData.map((college, index) => (
        <div
          key={index}
          style={{ margin: "20px", padding: "20px", border: "5px solid black" }}
        >
          <h2>Name : {college.name}</h2>
          <h2>{college.city}</h2>
          <h2>Students</h2>
          {college.student.map((stud, index) => (
            <div key={index}>
              <ul>
                <li>Name : {stud.name}</li>
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
export default CollegeData;
