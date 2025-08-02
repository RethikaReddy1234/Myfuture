import React from 'react';

const PredictContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('🌠 Your message has been sent to the oracle!');
    e.target.reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center p-6"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1600&q=80')" }}
    >
      {/* Glassmorphism Container */}
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-3xl shadow-xl border border-white/20 px-8 py-10 text-white text-center">
        {/* Title */}
        <h2 className="text-4xl font-bold flex items-center justify-center gap-2 mb-8">
          🔮 Predict My Future
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col lg:flex-row items-center justify-center gap-4"
        >
          {/* Name Input */}
          <input
            type="text"
            placeholder="Enter full name"
            required
            className="bg-black/70 placeholder-gray-300 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 w-full lg:w-1/3"
          />

          {/* Date Input */}
          <input
            type="date"
            required
            className="bg-black/70 placeholder-gray-300 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 w-full lg:w-1/3"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-black hover:bg-gray-800 text-white font-semibold px-6 py-2 rounded-md transition"
          >
            Predict Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default PredictContactForm;
