import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center">
            <h1 className="text-9xl font-bold text-gray-800">404</h1>
            <h2 className="text-4xl font-semibold text-gray-600 mt-4">Page Not Found</h2>
            <p className="text-lg text-gray-500 mt-4">
                The page you are looking for does not exist.
            </p>
            <Link
                to="/"
                className="mt-8 px-6 py-3 bg-blue-500 text-white rounded-lg text-lg font-semibold hover:bg-blue-600 transition-colors"
            >
                Go to Homepage
            </Link>
        </div>
    );
}

export default NotFoundPage;