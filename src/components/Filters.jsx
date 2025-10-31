import React from "react";

export default function Filters({ filters, onChange, onApply }) {
  return (
    <div className="bg-amber-100 p-4 rounded-xl mb-6 flex flex-wrap gap-4 items-end">
      <div>
        <label className="block text-sm font-semibold text-amber-900">Location</label>
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={onChange}
          placeholder="e.g. Maasai Mara"
          className="border rounded-lg px-3 py-2 w-48 focus:ring-2 focus:ring-amber-700"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-amber-900">Duration</label>
        <input
          type="text"
          name="duration"
          value={filters.duration}
          onChange={onChange}
          placeholder="e.g. 3 Days"
          className="border rounded-lg px-3 py-2 w-36 focus:ring-2 focus:ring-amber-700"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-amber-900">Min Price</label>
        <input
          type="number"
          name="minPrice"
          value={filters.minPrice}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 w-28 focus:ring-2 focus:ring-amber-700"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-amber-900">Max Price</label>
        <input
          type="number"
          name="maxPrice"
          value={filters.maxPrice}
          onChange={onChange}
          className="border rounded-lg px-3 py-2 w-28 focus:ring-2 focus:ring-amber-700"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-amber-900">Search</label>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={onChange}
          placeholder="e.g. Safari"
          className="border rounded-lg px-3 py-2 w-48 focus:ring-2 focus:ring-amber-700"
        />
      </div>

      <button
        onClick={onApply}
        className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition"
      >
        Apply Filters
      </button>
    </div>
  );
}
