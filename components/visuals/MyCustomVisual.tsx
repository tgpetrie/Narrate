import React from 'react';

export const MyCustomVisual: React.FC = () => {
    return (
        <div className="w-full h-full flex items-center justify-center">
            {/* Replace this with your own content */}
            <div className="text-center">
                <img
                    src="/path/to/your/image.jpg"
                    alt="Your custom visual"
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
                <p className="mt-4 text-white text-lg">Your custom description</p>
            </div>
        </div>
    );
};
