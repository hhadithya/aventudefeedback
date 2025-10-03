'use client';

import Image from 'next/image';
import FloatingCircles from '../components/FloatingCircles';
import LoadingAnimation from '../components/LoadingAnimation';
import FeedbackCard from '../components/FeedbackCard';
import feedbackData from '../data/feedback.json';

export default function Home() {

  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-white text-gray-800">
      <LoadingAnimation />
      <FloatingCircles />
      
      {/* Header Section - Full Screen */}
      <section className="snap-start h-screen flex flex-col items-center justify-center px-8 relative">
        <div className="relative z-10 text-center max-w-4xl mx-auto">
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

        {/* Scroll Indicator - Only visible on first section */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <p className="text-gray-600 text-sm tracking-widest uppercase">Scroll Down</p>
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Feedback Section - Full Screen */}
      <section className="snap-start h-screen flex flex-col items-center justify-center px-8 py-16 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-light text-center mb-16 text-gray-900">
            What Students Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedbackData.map((feedback, index) => (
              <FeedbackCard
                key={feedback.id}
                feedback={feedback}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
