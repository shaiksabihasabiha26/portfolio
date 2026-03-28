import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        textAlign: "center",
        padding: "100px 20px",
        backgroundColor: "#0f172a",
        color: "white"
      }}
    >
      <h1 style={{ fontSize: "40px" }}>Shaik Sabiha</h1>
      <p style={{ fontSize: "20px", marginTop: "10px" }}>
        Frontend Developer | Full Stack Enthusiast | Data Analyst
      </p>
    </motion.div>
  );
}
<a 
  href="https://github.com/shaiksabihasabiha26" 
  target="_blank"
  rel="noreferrer"
  style={{
    marginTop: "20px",
    display: "inline-block",
    backgroundColor: "#2563eb",
    color: "white",
    padding: "10px 20px",
    borderRadius: "6px",
    textDecoration: "none"
  }}
>
  View My Work
</a>
