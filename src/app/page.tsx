
import React from "react";


const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-6 text-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">LearnHub Academy</h1>
      <p className="text-gray-700 mb-6 max-w-xl">
        Your journey to knowledge starts here. Explore courses, tutorials, and resources to level up your skills.
      </p>

      <img
        src="aaa.jfif"
        alt="Books and Study"
        width={400}
        height={300}
        className="rounded-lg shadow-lg"
      />

      <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
        Get Started
       
      </button>
    </div>
  );
};

export default Home;
