import React from 'react'


export default function Footer() {
return (
<footer className="bg-deepgreen text-white mt-16">
<div className="container mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
<div>
<h4 className="text-xl font-semibold mb-4">Afrikaan Heartland Adventures</h4>
<p>Experience Kenya’s wild beauty with locally guided tours and authentic cultural journeys.</p>
</div>


<div>
<h4 className="text-lg font-semibold mb-4">Quick Links</h4>
<ul className="space-y-2">
<li><a href="#tours" className="hover:text-ochre">Tours</a></li>
<li><a href="#booking" className="hover:text-ochre">Book Now</a></li>
<li><a href="#contact" className="hover:text-ochre">Contact</a></li>
</ul>
</div>


<div>
<h4 className="text-lg font-semibold mb-4">Follow Us</h4>
<div className="flex space-x-4">
<a href="#" className="hover:text-ochre">Instagram</a>
<a href="#" className="hover:text-ochre">Facebook</a>
<a href="#" className="hover:text-ochre">TikTok</a>
</div>
</div>
</div>


<div className="text-center py-4 bg-ochre text-white">
© {new Date().getFullYear()} Afrikaan Heartland Adventures — All Rights Reserved.
</div>
</footer>
)
}