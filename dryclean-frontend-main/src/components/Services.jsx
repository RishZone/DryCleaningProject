import React from "react";

const Services = ({ setActivePricing }) => {
  return (
    <section id="services" className="py-16">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Dry Cleaning</h3>
            <p>We clean your delicate garments with utmost care.</p>
            <a href="#pricing" onClick={() => setActivePricing('drycleaning')} className="text-blue-500 hover:underline">View Prices</a>
          </div>
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Ironing</h3>
            <p>Professional ironing and steam pressing for a flawless finish.</p>
            <a href="#pricing" onClick={() => setActivePricing('ironing')} className="text-blue-500 hover:underline">View Prices</a>
          </div>
          <div className="bg-white shadow-md p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Laundry Services</h3>
            <p>Quick and efficient laundry for everyday wear.</p>
            <a href="#pricing" onClick={() => setActivePricing('laundry')} className="text-blue-500 hover:underline">View Prices</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
