export default function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "MongoDB",
    "SQL",
    "GitHub"
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#0f172a", color: "white" }}>
      <h2 style={{ textAlign: "center", fontSize: "30px" }}>My Skills</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: "20px"
      }}>
        {skills.map((skill, index) => (
          <div key={index} style={{
            background: "#1e293b",
            padding: "10px 20px",
            margin: "10px",
            borderRadius: "20px"
          }}>
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}
