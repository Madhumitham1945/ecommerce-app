// pages/Home.js - Should be simple like this
import React from 'react';
import Hero from '../components/Hero';

const Home = ({ onShopNow }) => {
  return <Hero onShopNow={onShopNow} />;
};

export default Home;