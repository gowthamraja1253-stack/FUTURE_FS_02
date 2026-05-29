import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center p-4 text-center">
      <h1 className="text-9xl font-bold text-dark-800 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-white mb-4">Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn-primary flex items-center gap-2">
        <Home size={18} />
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
