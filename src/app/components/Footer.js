
import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="footer-section">
                    <h3 className="text-xl font-bold mb-4">About Us</h3>
                    <p className="text-gray-300">Dhanam Paints - Quality paint products for your needs.</p>
                </div>
                
                <div className="footer-section">
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="/" className="text-gray-300 hover:text-white transition">Home</a></li>
                        <li><a href="/products" className="text-gray-300 hover:text-white transition">Products</a></li>
                        <li><a href="/about" className="text-gray-300 hover:text-white transition">About</a></li>
                        <li><a href="/contact" className="text-gray-300 hover:text-white transition">Contact</a></li>
                    </ul>
                </div>
                
                <div className="footer-section">
                    <h3 className="text-xl font-bold mb-4">Contact</h3>
                    <p className="text-gray-300">Email: info@dhanamaints.com</p>
                    <p className="text-gray-300">Phone: +1 (555) 123-4567</p>
                </div>
            </div>
            
            <div className="footer-bottom border-t border-gray-700 mt-8 pt-8 text-center">
                <p className="text-gray-400">&copy; {currentYear} Dhanam Paints. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;