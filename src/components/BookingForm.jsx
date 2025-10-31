import { useState, useEffect } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 1,
    tourType: '',
    fullName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tours data
  useEffect(() => {
    const fetchTours = async () => {
      try {
        setLoading(true);
        // Replace with your actual API endpoint
        const response = await fetch('/api/tours');
        if (!response.ok) {
          throw new Error('Failed to fetch tours');
        }
        const data = await response.json();
        setTours(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching tours:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);

  // Get selected tour safely
  const selectedTour = tours.find(tour => tour.id === formData.destination);

  // Calculate total price safely
  const calculateTotalPrice = () => {
    if (!selectedTour || !selectedTour.price) return 0;
    
    const nights = formData.checkIn && formData.checkOut 
      ? Math.ceil((new Date(formData.checkOut) - new Date(formData.checkIn)) / (1000 * 60 * 60 * 24))
      : 0;

    return selectedTour.price * formData.guests * Math.max(nights, 1);
  };

  const totalPrice = calculateTotalPrice();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!selectedTour) {
      alert('Please select a destination');
      return;
    }

    try {
      // Replace with your actual booking API
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          totalPrice,
          tour: selectedTour
        }),
      });

      if (response.ok) {
        alert('Booking submitted successfully!');
        // Reset form
        setFormData({
          destination: '',
          checkIn: '',
          checkOut: '',
          guests: 1,
          tourType: '',
          fullName: '',
          email: '',
          phone: '',
          specialRequests: ''
        });
      } else {
        throw new Error('Booking failed');
      }
    } catch (err) {
      alert('Error submitting booking. Please try again.');
      console.error('Booking error:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--color-primary)]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-600">
        <p>Error loading tours: {error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 bg-[var(--color-primary)] text-white px-4 py-2 rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Destination Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Destination *
        </label>
        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
        >
          <option value="">Choose a destination</option>
          {tours.map((tour) => (
            <option key={tour.id} value={tour.id}>
              {tour.name} - ${tour.price || 0}/person
            </option>
          ))}
        </select>
      </div>

      {/* Tour Details Display */}
      {selectedTour && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">Selected Tour</h3>
          <p><strong>Name:</strong> {selectedTour.name}</p>
          <p><strong>Price:</strong> ${selectedTour.price || 0} per person</p>
          <p><strong>Duration:</strong> {selectedTour.duration || 'Not specified'}</p>
          {selectedTour.description && (
            <p><strong>Description:</strong> {selectedTour.description}</p>
          )}
        </div>
      )}

      {/* Date Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Check-in Date *
          </label>
          <input
            type="date"
            name="checkIn"
            value={formData.checkIn}
            onChange={handleChange}
            required
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Check-out Date *
          </label>
          <input
            type="date"
            name="checkOut"
            value={formData.checkOut}
            onChange={handleChange}
            required
            min={formData.checkIn || new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
          />
        </div>
      </div>

      {/* Number of Guests */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Number of Guests *
        </label>
        <select
          name="guests"
          value={formData.guests}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
        >
          {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
            <option key={num} value={num}>
              {num} {num === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </div>

      {/* Tour Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tour Type
        </label>
        <select
          name="tourType"
          value={formData.tourType}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
        >
          <option value="">Select tour type</option>
          <option value="adventure">Adventure</option>
          <option value="cultural">Cultural</option>
          <option value="relaxation">Relaxation</option>
          <option value="family">Family</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>

      {/* Personal Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
        />
      </div>

      {/* Special Requests */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Special Requests
        </label>
        <textarea
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          rows="4"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent"
          placeholder="Any special requirements or requests..."
        />
      </div>

      {/* Price Summary */}
      {selectedTour && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-2">Price Summary</h3>
          <p><strong>Base Price:</strong> ${selectedTour.price || 0} x {formData.guests} guests</p>
          <p><strong>Total:</strong> ${totalPrice}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-[var(--color-primary)] text-white py-3 px-6 rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors duration-300 font-semibold text-lg"
      >
        Book Now
      </button>
    </form>
  );
}