import GetStart from '@/src/components/home/GetStart';
import MagazineHeroSection from '@/src/components/home/MagazineHeroSection';
import React from 'react';

const Magazine = () => {
  return (
    <div className="w-full bg-white">
      <MagazineHeroSection />
      <GetStart />
    </div>
  );
};

export default Magazine;
