import React from "react";

const cardData = [
  { id: 1, title: "HTML & CSS", description: "Learn the building blocks of the web.", image: "https://picsum.photos/seed/html/300/200" },
  { id: 2, title: "JavaScript", description: "Add interactivity to your websites.", image: "https://picsum.photos/seed/js/300/200" },
  { id: 3, title: "React", description: "Build modern user interfaces with components.", image: "https://picsum.photos/seed/react/300/200" },
  { id: 4, title: "Node.js", description: "Run JavaScript on the server side.", image: "https://picsum.photos/seed/node/300/200" },
  { id: 5, title: "Databases", description: "Store and manage your application data.", image: "https://picsum.photos/seed/db/300/200" },
  { id: 6, title: "DevOps", description: "Deploy and monitor your applications.", image: "https://picsum.photos/seed/devops/300/200" },
];

function Cards() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Learning Paths</h2>
      <div style={styles.container}>
        {cardData.map((card) => (
          <div key={card.id} style={styles.card}>
            <img src={card.image} alt={card.title} style={styles.image} />
            <div style={styles.body}>
              <h3 style={styles.title}>{card.title}</h3>
              <p style={styles.description}>{card.description}</p>
              <button style={styles.button}>Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    padding: "20px",
    width: "1200px",
    margin: "0 auto",
  },
  card: {
    width: "180px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  image: {
    width: "180px",
    height: "120px",
  },
  body: {
    padding: "12px",
  },
  title: {
    margin: "0 0 8px 0",
    fontSize: "16px",
  },
  description: {
    margin: "0 0 12px 0",
    fontSize: "13px",
    color: "#555",
  },
  button: {
    padding: "6px 14px",
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
  },
};

export default Cards;
