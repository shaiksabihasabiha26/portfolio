export default function Experience() {

  const experiences = [
    {
      role: "Full Stack Developer Intern",
      company: "Future Interns",
      duration: "Feb 2026 - Mar 2026",
      description: "Worked on web development projects using React.js and Node.js. Improved application performance and collaborated on API integration."
    },
    {
      role: "Full Stack Developer Intern",
      company: "Codech Technologies",
      duration: "Oct 2025 - Nov 2025",
      description: "Developed full-stack features using React.js, Node.js, SQL, and MongoDB. Focused on performance, scalability, and clean code."
    }
  ];

  return (
    <div style={{ padding: "40px", backgroundColor: "#f8fafc" }}>
      <h2 style={{ textAlign: "center", fontSize: "30px" }}>Experience</h2>

      {experiences.map((exp, index) => (
        <div key={index} style={{
          background: "white",
          padding: "20px",
          margin: "20px auto",
          maxWidth: "600px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}>
          <h3>{exp.role}</h3>
          <h4>{exp.company}</h4>
          <p><strong>{exp.duration}</strong></p>
          <p>{exp.description}</p>
        </div>
      ))}
    </div>
  );
}
