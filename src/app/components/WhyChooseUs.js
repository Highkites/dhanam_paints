import React from 'react';

export default function WhyChooseUs() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">Why Choose Us</h2>
                <p className="text-center text-gray-600 mb-12">Discover what makes us different</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Products</h3>
                        <p className="text-gray-600">Premium paint with exceptional durability and color accuracy.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Support</h3>
                        <p className="text-gray-600">Our team is here to help you choose the perfect paint for any project.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Affordable Pricing</h3>
                        <p className="text-gray-600">Best value for your money without compromising on quality.</p>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Delivery</h3>
                        <p className="text-gray-600">Quick shipping to get your project started right away.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}