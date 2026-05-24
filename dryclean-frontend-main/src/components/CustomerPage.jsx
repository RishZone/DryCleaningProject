import React, { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import Services from './Services';
import Pricing from './Pricing';
import OrderAndPay from './OrderAndPay';
import Footer from './Footer';
import ContactForm from './ContactForm';
import LoginModal from './LoginModal';
import SignupModal from './SignupModal';

const CustomerPage = () => {
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState({});
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gray-100">
      {loading && (
        <div className="fixed top-0 left-0 w-full h-full bg-white flex items-center justify-center z-50">
          <div className="border-4 border-gray-300 border-t-blue-500 rounded-full w-10 h-10 animate-spin"></div>
        </div>
      )}
      <Header onLogin={() => setShowLogin(true)} onSignup={() => setShowSignup(true)} />
      <Hero />
      <Services />
      <Pricing cart={cart} setCart={setCart} />
      <OrderAndPay cart={cart} />
      <Footer />
      <ContactForm />
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} />}
    </div>
  );
};

export default CustomerPage;
