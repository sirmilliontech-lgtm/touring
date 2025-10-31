import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AllToursAndPackages() {
  const [packages, setPackages] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [activeImage, setActiveImage] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const packagesPerPage = 6;

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch("https://sirmillion.co.ke/get_featured_packages.php");
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();

        if (data.success && Array.isArray(data.data)) {
          const formatted = data.data.map((pkg) => {
            let imageList = [];
            if (Array.isArray(pkg.images)) {
              imageList = pkg.images;
            } else if (pkg.image_urls) {
              imageList = pkg.image_urls.split(",").map((i) => i.trim());
            } else if (pkg.image) {
              imageList = pkg.image.split(",").map((i) => i.trim());
            }
            return { ...pkg, imageList };
          });
          setPackages(formatted);
          setFiltered(formatted);
        } else {
          throw new Error("Invalid data format");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch packages. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);


  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filteredData = packages.filter(
      (pkg) =>
        pkg.package_name?.toLowerCase().includes(term) ||
        pkg.location?.toLowerCase().includes(term)
    );
    setFiltered(filteredData);
    setCurrentPage(1);
  }, [searchTerm, packages]);

  
  const indexOfLast = currentPage * packagesPerPage;
  const indexOfFirst = indexOfLast - packagesPerPage;
  const currentPackages = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / packagesPerPage);
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  const toggleDetails = (id) => setExpanded(expanded === id ? null : id);
  const nextImage = (id, total) =>
    setActiveImage((prev) => ({
      ...prev,
      [id]: prev[id] + 1 < total ? prev[id] + 1 : 0,
    }));
  const prevImage = (id, total) =>
    setActiveImage((prev) => ({
      ...prev,
      [id]: prev[id] - 1 >= 0 ? prev[id] - 1 : total - 1,
    }));

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-center text-red-600">{error}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf5ef] via-[#fffaf4] to-[#f9f6f1] text-gray-800">
      
      <header className="relative bg-gradient-to-r from-[#2f5233] via-[#4a7c59] to-[#a78b5a] py-24 text-center text-white shadow-lg">
        <h1 className="text-5xl md:text-6xl font-bold tracking-wide mb-4 font-[Poppins]">
          Explore Our Tours & Packages
        </h1>
        <p className="max-w-2xl mx-auto text-lg opacity-90 font-light">
          Embark on unforgettable journeys across Africa — crafted for adventure, culture, and authenticity.
        </p>

      
        <div className="absolute bottom-[-1.5rem] left-1/2 -translate-x-1/2 w-[90%] md:w-1/2 bg-white rounded-xl shadow-2xl flex items-center gap-3 p-3 border border-[#e0d5c1]">
          <input
            type="text"
            placeholder="Search by destination or package name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-grow px-4 py-2 rounded-lg border border-transparent focus:outline-none focus:ring-2 focus:ring-[#4a7c59] text-gray-700"
          />
          <button className="bg-[#a78b5a] hover:bg-[#8c6c3a] text-white font-semibold px-5 py-2 rounded-lg transition-all">
            Search
          </button>
        </div>
      </header>

     
      <main className="container mx-auto px-4 pt-20 pb-16">
        {currentPackages.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {currentPackages.map((pkg) => {
              const currentIndex = activeImage[pkg.id] || 0;
              const images = pkg.imageList.length > 0 ? pkg.imageList : ["/placeholder.jpg"];
              return (
                <div
                  key={pkg.id}
                  className="bg-white border border-[#e8dcc2] rounded-2xl shadow-lg overflow-hidden transition-all hover:shadow-2xl hover:-translate-y-1"
                >
                 
                  <div className="relative">
                    <img
                      src={images[currentIndex]}
                      alt={pkg.package_name || pkg.title}
                      className="w-full h-64 object-cover"
                    />
                    {images.length > 1 && (
                      <>
                        <button
                          onClick={() => prevImage(pkg.id, images.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 text-[#2f5233] rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-white"
                        >
                          ‹
                        </button>
                        <button
                          onClick={() => nextImage(pkg.id, images.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 text-[#2f5233] rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-white"
                        >
                          ›
                        </button>
                      </>
                    )}
                    {pkg.is_featured === "1" && (
                      <span className="absolute top-3 left-3 bg-[#e67e22] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                        Featured
                      </span>
                    )}
                  </div>

                  
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-[#2f5233] mb-2 font-[Poppins]">
                      {pkg.package_name || pkg.title}
                    </h3>

                    {pkg.location && (
                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <MapPin size={14} className="mr-1 text-[#4a7c59]" />
                        <span>{pkg.location}</span>
                      </div>
                    )}

                    <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                      {expanded === pkg.id
                        ? pkg.description
                        : pkg.description?.substring(0, 90) + "..."}
                      {pkg.description?.length > 90 && (
                        <button
                          onClick={() => toggleDetails(pkg.id)}
                          className="text-[#4a7c59] font-semibold ml-1 hover:underline"
                        >
                          {expanded === pkg.id ? "See less ▲" : "See more ▼"}
                        </button>
                      )}
                    </p>

                    <div className="flex justify-between items-center mb-4">
                      <p className="text-sm text-gray-800">
                        <span className="font-semibold">Duration:</span>{" "}
                        {pkg.duration || "N/A"} days
                      </p>
                      <p className="text-[#2f5233] font-bold text-lg">
                        ${pkg.price || "N/A"}
                      </p>
                    </div>

                    <Link
                      to={`/packages/${pkg.id}`}
                      className="block w-full text-center bg-[#4a7c59] hover:bg-[#3d664a] text-white font-semibold py-2 rounded-lg transition"
                    >
                      View Details
                    </Link>

                    {pkg.availability && (
                      <div className="mt-4 text-sm">
                        <span className="font-semibold text-gray-700">
                          Availability:
                        </span>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {pkg.availability.split(",").map((month, index) => (
                            <span
                              key={index}
                              className="bg-[#f5f2ec] border border-[#e0d5c1] text-gray-700 px-2 py-1 rounded-md text-xs"
                            >
                              {month.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-12">
            No packages match your search.
          </p>
        )}

 
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 space-x-4">
            <button
              onClick={prevPage}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-[#f2e8d5] text-[#2f5233] rounded-md hover:bg-[#e8dcc2] disabled:opacity-50 font-semibold"
            >
              Previous
            </button>
            <span className="font-medium text-gray-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={nextPage}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-[#f2e8d5] text-[#2f5233] rounded-md hover:bg-[#e8dcc2] disabled:opacity-50 font-semibold"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
