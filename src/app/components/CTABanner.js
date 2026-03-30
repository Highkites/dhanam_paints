"use client";
import React from 'react';

export default function CTABanner() {
    return (
        <div className="w-full bg-gradient-to-r from-blue-600 to-blue-800 py-16 px-4">
            <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Ready to transform your space?</h2>
                <p className="text-lg text-blue-100 mb-8">Discover our premium paint collection today</p>
                <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">Shop Now</button>
            </div>
        </div>
    );
}