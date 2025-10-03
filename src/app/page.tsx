'use client';

import Image from 'next/image';
import FloatingCircles from '../components/FloatingCircles';
import ScrollDownIndicator from '../components/ScrollDownIndicator';
import LoadingAnimation from '../components/LoadingAnimation';
import feedbackData from '../data/feedback.json';

export default function Home() {

  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-white text-gray-800">
      <LoadingAnimation />
      <FloatingCircles />
      <ScrollDownIndicator />
      
      {/* Header Section - Full Screen */}
      <section className="snap-start h-screen flex flex-col items-center justify-center px-8">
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
      </section>

      {/* Feedback Section - Full Screen */}
      <section className="snap-start h-screen flex flex-col items-center justify-center px-8 relative z-10">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-light text-center mb-16 text-gray-900">
            What Students Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {feedbackData.map((feedback) => (
              <div
                key={feedback.id}
                className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col h-full">
                  <p className="text-gray-700 text-base leading-relaxed mb-4 flex-grow">
                    &ldquo;{feedback.quote}&rdquo;
                  </p>
                  <p className="text-gray-900 font-medium text-sm">
                    — {feedback.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
