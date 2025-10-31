import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BreadCrumb from "../components/BreadCrumbs";
import { MapPin, ArrowLeft } from "lucide-react";

const DestinationDetails = () => {
  const { slug } = useParams(); 
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await fetch("https://sirmillion.co.ke/get_all_destinations.php");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        if (data.success) {
          const normalizeSlug = (name) =>
            name.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

          const found = data.data.find((d) => normalizeSlug(d.location) === slug);
          if (!found) throw new Error("Destination not found");
          setDestination(found);
        } else {
          throw new Error(data.message || "Failed to fetch destination");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message || "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [slug]);


  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
        <p className="mt-3 text-gray-600">Loading destination...</p>
      </div>
    );
  }


  if (error) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-center">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <button
          onClick={() => navigate("/destinations")}
          className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-6 py-3 rounded-lg transition"
        >
          Back to All Destinations
        </button>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <BreadCrumb title={destination.location} path="Destinations" />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Image Section */}
        <div className="rounded-2xl overflow-hidden shadow-lg mb-8">
          <img
            src={destination.image}
            alt={destination.location}
            className="w-full h-[400px] object-cover"
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/800x400?text=No+Image")
            }
          />
        </div>

        {/* Details */}
        <div className="bg-white shadow-md rounded-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {destination.location}
          </h1>
          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin size={16} className="mr-1" /> Kenya
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {destination.description || "No description available."}
          </p>

          {/* Info Section */}
          <div className="flex flex-wrap gap-6">
            <div className="bg-amber-50 px-5 py-3 rounded-lg">
              <p className="text-sm text-gray-600">Duration</p>
              <p className="text-lg font-semibold text-amber-700">
                {destination.days
                  ? `${destination.days} Day${destination.days > 1 ? "s" : ""}`
                  : "N/A"}
              </p>
            </div>

            <div className="bg-amber-50 px-5 py-3 rounded-lg">
              <p className="text-sm text-gray-600">Price</p>
              <p className="text-lg font-semibold text-amber-700">
                {parseFloat(destination.price) > 0
                  ? `Ksh ${parseFloat(destination.price).toLocaleString()}`
                  : "Price on Request"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
