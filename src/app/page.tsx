'use client';

import Image from 'next/image';
import FloatingCircles from '../components/FloatingCircles';
import ScrollDownIndicator from '../components/ScrollDownIndicator';
import LoadingAnimation from '../components/LoadingAnimation';

export default function Home() {

  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-x-hidden">
      <LoadingAnimation />
      <FloatingCircles />
      <ScrollDownIndicator />
      
      {/* Header Section */}
      <header className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <Image
              src="/Images/logo.png"
              alt="Aventude Logo"
              width={300}
              height={100}
              priority
              className="mx-auto"
            />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-light mb-8 text-gray-900">
            Software Engineering in the AI Era
          </h2>
          
          <p className="text-xl text-gray-800 mb-16 max-w-2xl mx-auto leading-relaxed">
            Transforming the future of software development through cutting-edge AI integration and hands-on learning experiences.
          </p>
        </div>
      </header>


    </div>
  );
}
