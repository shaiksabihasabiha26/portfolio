export default function Contact() {
  return (
    <div style={{
      padding: "40px",
      backgroundColor: "#0f172a",
      color: "white",
      textAlign: "center"
    }}>
      <h2 style={{ fontSize: "30px" }}>Contact Me</h2>

      <p style={{ marginTop: "20px" }}>
        📧 Email: shaiksabihasabiha26@gmail.com
      </p>

      <p>
        🔗 LinkedIn: 
        <a 
          href="https://www.linkedin.com/in/sabiha-sk-62749a2b3" 
          target="_blank" 
          rel="noreferrer"
          style={{ color: "#38bdf8", marginLeft: "5px" }}
        >
          View Profile
        </a>
      </p>

      <p>
        💻 GitHub: 
        <a 
          href="https://github.com/shaiksabihasabiha26" 
          target="_blank" 
          rel="noreferrer"
          style={{ color: "#38bdf8", marginLeft: "5px" }}
        >
          View GitHub
        </a>
      </p>
    </div>
  );
}
