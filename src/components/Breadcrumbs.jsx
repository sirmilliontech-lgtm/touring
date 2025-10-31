import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const Breadcrumbs = () => {
  const location = useLocation();

  // Split path into segments
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Generate breadcrumb items
  const breadcrumbs = [
    { name: "Home", path: "/" },
    ...pathnames.map((name, index) => {
      const routeTo = "/" + pathnames.slice(0, index + 1).join("/");

      // Format readable names
      let label = name
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

      // Customize based on known routes
      if (name === "destinations") label = "Destinations";
      if (name === "tours") label = "Tours";
      if (name === "blog") label = "Blog";
      if (name === "about") label = "About Us";
      if (name === "contact") label = "Contact";
      if (name === "booking") label = "Booking";

      return { name: label, path: routeTo };
    }),
  ];

  // Hide breadcrumb on home
  if (location.pathname === "/") return null;

  return (
    <nav className="bg-gray-50 py-3 text-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center text-gray-600">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <div key={crumb.path} className="flex items-center">
              {!isLast ? (
                <Link
                  to={crumb.path}
                  className="text-amber-700 hover:underline font-medium"
                >
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-gray-500">{crumb.name}</span>
              )}
              {!isLast && (
                <ChevronRight className="w-4 h-4 mx-2 text-gray-400" />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
};

export default Breadcrumbs;
