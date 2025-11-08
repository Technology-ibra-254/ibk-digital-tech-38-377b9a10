import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import SubpageFooter from "@/components/SubpageFooter";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const NotFound = () => {
  const location = useLocation();
  useScrollReveal();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center scroll-reveal-scale">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
        <a href="/" className="text-foreground underline hover:opacity-80">
          Return to Home
        </a>
      </div>
      <SubpageFooter />
    </div>
  );
};

export default NotFound;
