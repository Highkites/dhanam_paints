import React from 'react';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'John Doe',
            role: 'Homeowner',
            message: 'Great paint quality and excellent service!',
            rating: 5
        },
        {
            id: 2,
            name: 'Jane Smith',
            role: 'Contractor',
            message: 'Best colors and durability in the market.',
            rating: 5
        },
        {
            id: 3,
            name: 'Mike Johnson',
            role: 'Designer',
            message: 'Outstanding finish and customer support.',
            rating: 4
        }
    ];

    return (
        <div className="w-full py-16 px-4 bg-gray-50">
            <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Customers Say</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {testimonials.map(testimonial => (
                    <div key={testimonial.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                        <p className="text-gray-600 italic mb-4">"{testimonial.message}"</p>
                        <p className="font-semibold text-gray-800">{testimonial.name}</p>
                        <p className="text-sm text-gray-500 mb-3">{testimonial.role}</p>
                        <div className="text-yellow-400">{'⭐'.repeat(testimonial.rating)}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;