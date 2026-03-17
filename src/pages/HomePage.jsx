import React from 'react';
import Hero from '../components/Hero';
import FeaturesOverview from '../components/FeaturesOverview';
import Frameworks from '../components/Frameworks';
import AgentsGallery from '../components/AgentsGallery';
import QuickGuide from '../components/QuickGuide';
import CallToAction from '../components/CallToAction';

const HomePage = () => {
  return (
    <>
      <Hero />
      <FeaturesOverview />
      <Frameworks />
      <AgentsGallery />
      <QuickGuide />
      <CallToAction />
    </>
  );
};

export default HomePage;
