export default function Projects() {

  const projects = [
    {
      title: "Real-Time Document Editor",
      description: "Collaborative editor with live updates using React, Node.js, Socket.IO, MongoDB",
      link: "https://github.com/shaiksabihasabiha26/DOCUMENT-EDITOR"
    },
    {
      title: "Chrome Time Tracking Extension",
      description: "Tracks website usage and generates productivity reports using JavaScript and Chrome APIs",
      link: "https://github.com/shaiksabihasabiha26/CHROME-EXTENSION-FOR-TIME-TRACKING"
    },
    {
      title: "Static Business Website",
      description: "Responsive website built using HTML, CSS, Bootstrap for a local business",
      link: "https://lnkd.in/gupMbBWy"
    }
  ];

  return (
    <div style={{ padding: "60px 20px", backgroundColor: "#f1f5f9" }}>
      
      <h2 style={{
        textAlign: "center",
        fontSize: "32px",
        marginBottom: "40px"
      }}>
        My Projects
      </h2>

      {projects.map((project, index) => (
        <div 
          key={index}
          style={{
            background: "white",
            padding: "25px",
            margin: "20px auto",
            maxWidth: "650px",
            borderRadius: "12px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
            transition: "all 0.3s ease"
          }}

          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
          }}

          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
          }}
        >
          <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>
            {project.title}
          </h3>

          <p style={{ marginBottom: "15px", color: "#555" }}>
            {project.description}
          </p>

          <a 
            href={project.link} 
            target="_blank" 
            rel="noreferrer"
            style={{
              color: "white",
              backgroundColor: "#2563eb",
              padding: "8px 15px",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            View Project →
          </a>
        </div>
      ))}

    </div>
  );
}
