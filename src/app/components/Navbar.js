"use client";
import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <a href="/" className="text-2xl font-bold text-red-600">
                            Dhanam Paints
                        </a>
                    </div>
                    <div className={`hidden md:flex space-x-8 ${isOpen ? 'flex' : 'hidden'}`}>
                        <a href="/" className="text-gray-700 hover:text-red-600 transition-colors">
                            Home
                        </a>
                        <a href="/products" className="text-gray-700 hover:text-red-600 transition-colors">
                            Products
                        </a>
                        <a href="/about" className="text-gray-700 hover:text-red-600 transition-colors">
                            About
                        </a>
                        <a href="/contact" className="text-gray-700 hover:text-red-600 transition-colors">
                            Contact
                        </a>
                    </div>
                    <div className="md:hidden flex flex-col cursor-pointer" onClick={toggleMenu}>
                        <span className={`h-0.5 w-6 bg-gray-700 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`h-0.5 w-6 bg-gray-700 my-1 transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`h-0.5 w-6 bg-gray-700 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;