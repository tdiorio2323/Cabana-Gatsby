import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <section className="min-h-screen py-20 sm:py-32 px-4 bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
          About Cabana
        </h1>
        <div className="prose prose-invert max-w-none">
          <p className="text-lg text-neutral-300 mb-6">
            Cabana represents the pinnacle of nightlife luxury and exclusivity. We've created a sanctuary
            where creators, connoisseurs, and innovators converge to experience unforgettable moments.
          </p>
          <p className="text-lg text-neutral-300 mb-6">
            Our mission is to redefine the social experience by combining cutting-edge design,
            world-class service, and a carefully curated community of extraordinary individuals.
          </p>
          <h2 className="text-3xl font-bold text-white mt-12 mb-4">Our Vision</h2>
          <p className="text-lg text-neutral-300 mb-6">
            To create the world's most exclusive and immersive nightlife experience, where every detail
            is crafted to perfection and every member feels truly valued.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
