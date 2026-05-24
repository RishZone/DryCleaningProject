import React from "react";

const Hero = () => {
  return (
    <section
      className="h-96 flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: "url('https://via.placeholder.com/1500x800')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-black bg-opacity-50 p-10 rounded-lg">
        <h2 className="text-4xl font-bold mb-4">Professional Dry Cleaning Services</h2>
        <p className="text-lg mb-6">Fast, reliable, and affordable dry cleaning solutions for your busy life.</p>
        <a href="#contact" className="bg-blue-500 px-6 py-3 rounded hover:bg-blue-700">Get Started</a>
      </div>
    </section>
  );
};

export default Hero;