import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 text-center gap-4">
      <p className="text-xs font-mono uppercase tracking-widest text-primary">404</p>
      <h1 className="text-3xl sm:text-4xl font-bold">Page Not Found</h1>
      <p className="text-sm text-muted-foreground max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="cosmic-button inline-flex items-center text-xs mt-2">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;