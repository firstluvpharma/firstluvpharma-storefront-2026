
export default function Home() {
  return (
    <main style={{
      fontFamily: "Arial, sans-serif",
      background: "#f5f8fa",
      minHeight: "100vh",
      color: "#172b3a"
    }}>
      <header style={{
        background: "#063b35",
        color: "white",
        padding: "25px 8%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap"
      }}>
        <h2>FirstLuvPharma</h2>
        <nav>
          <a href="#home" style={{color:"white", margin:10}}>Home</a>
          <a href="#about" style={{color:"white", margin:10}}>About</a>
          <a href="#contact" style={{color:"white", margin:10}}>Contact</a>
        </nav>
      </header>

      <section id="home" style={{
        padding: "100px 8%",
        textAlign: "center",
        background: "linear-gradient(135deg,#e0f2ed,#ffffff)"
      }}>
        <h1 style={{fontSize: "44px"}}>
          Welcome to FirstLuvPharma
        </h1>
        <p style={{fontSize: "19px", lineHeight: 1.7}}>
          Your trusted destination for pharmaceutical
          information and professional healthcare guidance.
        </p>
        <a href="#about" style={{
          display: "inline-block",
          background: "#087c68",
          color: "white",
          padding: "15px 30px",
          borderRadius: "8px",
          textDecoration: "none"
        }}>
          Explore Our Website
        </a>
      </section>

      <section id="about" style={{
        padding: "65px 8%",
        textAlign: "center"
      }}>
        <h2>About FirstLuvPharma</h2>
        <p style={{maxWidth: "650px", margin: "auto", lineHeight: 1.8}}>
          We are committed to providing accessible
          pharmaceutical information, responsible medicine
          education and professional healthcare guidance.
        </p>
      </section>

      <section style={{
        padding: "45px 8%",
        background: "white",
        textAlign: "center"
      }}>
        <h2>Our Services</h2>
        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          flexWrap: "wrap",
          marginTop: "30px"
        }}>
          {[
            "Medicine Information",
            "Healthcare Guidance",
            "Pharmacist Enquiries"
          ].map((item) => (
            <div key={item} style={{
              background: "#e9f5f1",
              padding: "30px",
              borderRadius: "12px",
              minWidth: "180px"
            }}>
              <h3>{item}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" style={{
        padding: "65px 8%",
        textAlign: "center"
      }}>
        <h2>Contact Us</h2>
        <p>Have a question? Get in touch with our team.</p>
        <p>Email: Contact details coming soon.</p>
      </section>

      <footer style={{
        background: "#063b35",
        color: "white",
        textAlign: "center",
        padding: "25px"
      }}>
        © 2026 FirstLuvPharma. All rights reserved.
      </footer>
    </main>
  );
}
