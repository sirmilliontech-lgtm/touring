import React from 'react';

export default function ComparisonTool({ items = [] }) {
  if (!items.length) return null;
  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h3 className="text-xl font-semibold mb-4">Compare Tours</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr>
              <th></th>
              {items.map(i=> <th key={i.id} className="text-left p-2">{i.title}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 font-semibold">Price</td>
              {items.map(i=> <td key={i.id} className="p-2">{Number(i.price).toLocaleString('en-KE',{style:'currency',currency:i.currency||'KES'})}</td>)}
            </tr>
            <tr>
              <td className="p-2 font-semibold">Duration</td>
              {items.map(i=> <td key={i.id} className="p-2">{i.duration}</td>)}
            </tr>
            <tr>
              <td className="p-2 font-semibold">Location</td>
              {items.map(i=> <td key={i.id} className="p-2">{i.location}</td>)}
            </tr>
            <tr>
              <td className="p-2 font-semibold">Highlights</td>
              {items.map(i=> <td key={i.id} className="p-2">{i.short_description}</td>)}
            </tr>
            <tr>
              <td></td>
              {items.map(i=> <td key={i.id} className="p-2"><a href={`/tour/${i.slug||i.id}`} className="text-[var(--color-accent)] underline">View Tour</a></td>)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
