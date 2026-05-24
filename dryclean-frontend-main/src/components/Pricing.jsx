import React from "react";

const Section = ({ title, children }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="mb-4 border rounded-lg bg-white shadow">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-4 text-xl font-semibold flex justify-between items-center"
      >
        {title}
        <span>{open ? "−" : "+"}</span>
      </button>
      {open && <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">{children}</div>}
    </div>
  );
};

const QuantityControl = ({ quantity, onIncrease, onDecrease }) => (
  <div className="flex items-center justify-center mt-2 bg-pink-500 text-white rounded-full w-fit px-4 py-1">
    <button onClick={onDecrease} className="px-3 text-xl">−</button>
    <span className="px-4">{quantity}</span>
    <button onClick={onIncrease} className="px-3 text-xl">+</button>
  </div>
);

const PricingCard = ({ name, price, description, quantity, onAdd, onIncrease, onDecrease }) => (
  <div className="p-4 border rounded-lg bg-gray-100 flex flex-col justify-between">
    <div>
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-blue-600 font-semibold">{price}</p>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
    </div>
    {quantity > 0 ? (
      <QuantityControl
        quantity={quantity}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />
    ) : (
      <button
        onClick={onAdd}
        className="mt-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    )}
  </div>
);

// ✅ Accept cart and setCart as props from App.js
const Pricing = ({ cart, setCart }) => {

  const handleAdd = (item) => {
    setCart((prev) => ({ ...prev, [item]: 1 }));
  };

  const handleIncrease = (item) => {
    setCart((prev) => ({ ...prev, [item]: (prev[item] || 0) + 1 }));
  };

  const handleDecrease = (item) => {
    setCart((prev) => {
      const qty = (prev[item] || 0) - 1;
      if (qty <= 0) {
        const updated = { ...prev };
        delete updated[item];
        return updated;
      }
      return { ...prev, [item]: qty };
    });
  };

  const totalCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  const renderItems = (items) =>
    items.map(({ name, price, description }) => (
      <PricingCard
        key={name}
        name={name}
        price={price}
        description={description}
        quantity={cart[name] || 0}
        onAdd={() => handleAdd(name)}
        onIncrease={() => handleIncrease(name)}
        onDecrease={() => handleDecrease(name)}
      />
    ));

  return (
    <section id="pricing" className="py-16 bg-gray-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Service Pricing</h2>
        <div className="text-center mb-8">
          <span className="font-bold text-lg">Items in Cart: {totalCount}</span>
        </div>

        {/* Dry Cleaning */}
        <Section title="Dry Cleaning">
          {renderItems([
            { name: "Shirt & Pant", price: "₹150/set", description: "Professional set cleaning." },
            { name: "Kurta Pajama", price: "₹200/set", description: "Traditional kurta-pajama care." },
            { name: "Coat", price: "₹300/item", description: "Expert coat cleaning." },
            { name: "Half Jacket", price: "₹250/item", description: "Delicate care." },
            { name: "Coat & Pant", price: "₹500/set", description: "Full set dry cleaning." },
            { name: "Coat, Pant & Jacket", price: "₹700/set", description: "Formal combo cleaning." },
            { name: "Sherwani", price: "₹600/item", description: "Special attention to embroidery." },
            { name: "Blanket (Single)", price: "₹400/item", description: "Single blanket cleaning." },
            { name: "Double Blanket", price: "₹700/item", description: "Double-sized blankets." },
            { name: "Jersey/Sweater", price: "₹150/item", description: "Wool care." },
            { name: "Single Quilt (Rajai)", price: "₹500/item", description: "Deep quilt cleaning." },
            { name: "Lehenga (3-Piece)", price: "₹1000/set", description: "Designer wear care." },
            { name: "Carpet", price: "₹1500/item", description: "Large carpet cleaning." },
          ])}
        </Section>

        {/* Ironing */}
        <Section title="Ironing / Steam Press">
          {renderItems([
            { name: "Shirt Steam", price: "₹11/item", description: "Crisp shirt press." },
            { name: "T-Shirt Steam", price: "₹10/item", description: "Soft press for T-shirts." },
            { name: "Trousers / Jeans Steam", price: "₹12/item", description: "Sharp creases guaranteed." },
            { name: "Dress/Frock Steam", price: "₹20/item", description: "Elegant dress steaming." },
            { name: "Kurta Steam", price: "₹20/item", description: "Neat kurta appearance." },
            { name: "Jumpsuit Steam", price: "₹15/item", description: "Smoothen your jumpsuit." },
            { name: "Shorts Steam", price: "₹11/item", description: "Crease-free shorts." },
            { name: "Coat / Blazer Steam", price: "₹50/item", description: "Premium coat press." },
          ])}
        </Section>

        {/* Laundry */}
        <Section title="Laundry">
          {renderItems([
            { name: "Shirt", price: "₹50/item", description: "Standard wash." },
            { name: "Trousers", price: "₹60/item", description: "Gentle detergent clean." },
            { name: "Blanket", price: "₹200/item", description: "Warm and fresh." },
            { name: "Suit", price: "₹300/item", description: "Dry washed suits." },
            { name: "Jeans", price: "₹70/item", description: "Denim ready." },
            { name: "Jacket", price: "₹150/item", description: "Winter-ready." },
            { name: "Saree", price: "₹100/item", description: "Silk and cotton handled with care." },
            { name: "Curtains", price: "₹250/item", description: "Dust-free window care." },
            { name: "Bed Sheet", price: "₹120/item", description: "Crisp and clean bedding." },
          ])}
        </Section>
      </div>
    </section>
  );
};

export default Pricing;
