import React from 'react';

const Hero = () => {
    return (
        <section className="relative w-full h-screen bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center">
            <div className="text-center text-white px-4 max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold mb-4">Welcome to Dhanam Paints</h1>
                <p className="text-lg md:text-xl mb-8 opacity-90">Premium Quality Paints for Your Home</p>
                <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105">
                    Shop Now
                </button>
            </div>
        </section>
    );
};

export default Hero;