import React from 'react';

export const ImageVisual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <div className="relative max-w-4xl max-h-full">
                {/* Replace with your image path */}
                <img
                    src="/path/to/your/image.jpg"
                    alt="Your custom visual"
                    className="w-full h-full object-contain rounded-lg shadow-2xl"
                />
                {/* Optional overlay text */}
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-white text-lg font-medium">Your caption here</p>
                </div>
            </div>
        </div>
    );
};
