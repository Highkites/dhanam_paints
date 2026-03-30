"use client";
import React, { useState } from 'react';

const GalleryPreview = () => {
    const [images, setImages] = useState([
        { id: 1, src: '/images/gallery-1.jpg', alt: 'Gallery Image 1' },
        { id: 2, src: '/images/gallery-2.jpg', alt: 'Gallery Image 2' },
        { id: 3, src: '/images/gallery-3.jpg', alt: 'Gallery Image 3' },
        { id: 4, src: '/images/gallery-4.jpg', alt: 'Gallery Image 4' },
    ]);

    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <div className="w-full bg-gray-50 py-12 px-4">
            <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Gallery</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {images.map((image) => (
                    <div key={image.id} className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                        <img
                            src={image.src}
                            alt={image.alt}
                            className="w-full h-48 object-cover hover:scale-110 transition-transform duration-300"
                            onClick={() => setSelectedImage(image)}
                        />
                    </div>
                ))}
            </div>

            {selectedImage && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={() => setSelectedImage(null)}>
                    <div className="relative bg-white rounded-lg max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
                        <button className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-2xl font-bold" onClick={() => setSelectedImage(null)}>
                            ✕
                        </button>
                        <img src={selectedImage.src} alt={selectedImage.alt} className="w-full h-auto rounded-lg" />
                    </div>
                </div>
            )}
        </div>
    );
};

export default GalleryPreview;