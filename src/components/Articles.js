export default function Articles() {

  const articles = [
    {
      title: "Technical Scripter Journey – GFG",
      link: "https://www.geeksforgeeks.org/profile/shaiksabihbvyc?tab=posts"
    },
    {
      title: "My DSA Learning Journey",
      link: "https://www.geeksforgeeks.org/batch/gfg-160-problems?tab=Resources"
    }
  ];

  return (
    <div style={{ padding: "80px 20px", backgroundColor: "#f1f5f9" }}>
      
      <h2 style={{ 
        textAlign: "center", 
        fontSize: "32px",
        marginBottom: "30px"
      }}>
        Technical Articles
      </h2>

      {articles.map((article, index) => (
        <div 
          key={index} 
          style={{
            background: "white",
            padding: "20px",
            margin: "20px auto",
            maxWidth: "600px",
            borderRadius: "10px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            textAlign: "center",
            transition: "0.3s"
          }}

          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
          }}

          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <a 
            href={article.link} 
            target="_blank" 
            rel="noreferrer"
            style={{
              fontSize: "18px",
              color: "#2563eb",
              fontWeight: "bold",
              textDecoration: "none"
            }}
          >
            {article.title} →
          </a>
        </div>
      ))}

    </div>
  );
}
