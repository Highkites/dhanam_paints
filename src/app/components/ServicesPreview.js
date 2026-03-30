import React from 'react';

const ServicesPreview = () => {
    const services = [
        {
            id: 1,
            title: 'Interior Painting',
            description: 'Professional interior painting services for residential spaces',
            icon: '🎨'
        },
        {
            id: 2,
            title: 'Exterior Painting',
            description: 'Durable exterior coatings for commercial and residential properties',
            icon: '🏠'
        },
        {
            id: 3,
            title: 'Color Consultation',
            description: 'Expert color selection and design consultation services',
            icon: '🎯'
        },
        {
            id: 4,
            title: 'Wall Finishing',
            description: 'Specialty finishes including textured and decorative options',
            icon: '✨'
        }
    ];

    return (
        <div className="w-full bg-gradient-to-b from-gray-50 to-white py-16 px-4">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">Our Services</h1>
                <p className="text-center text-gray-600 text-lg mb-12">Explore our painting solutions</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => (
                        <div key={service.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 text-center">
                            <div className="text-5xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                            <p className="text-gray-600 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServicesPreview;