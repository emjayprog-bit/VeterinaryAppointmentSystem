import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="home">
      <Header />

      {/* Hero Section */}
      <main className="hero">
        {/* Left Content */}
        <div className="hero-left">
          <h1>
            Loving Care for <br /> Your <span>Precious Pets</span>
          </h1>
          <p>Your pet&apos;s happiness is our priority!</p>

          <div className="hero-buttons">
  <button className="btn-gradient">Book Your Pet&apos;s Visit</button>
  <button className="btn-outline">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#001B66"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="heart-icon"
    >
      <path d="M20.8 4.6c-1.5-1.5-3.9-1.5-5.4 0L12 8l-3.4-3.4c-1.5-1.5-3.9-1.5-5.4 0s-1.5 3.9 0 5.4L12 20l8.8-9.9c1.5-1.5 1.5-3.9 0-5.5z" />
    </svg>
    Learn More
  </button>
</div>

        </div>

        {/* Right Image Placeholder */}
        <div className="hero-right">
          <div className="image-placeholder"></div>
          <div className="carousel-dots">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
