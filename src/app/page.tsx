'use client';

import { useState } from 'react';
import Image from 'next/image';
import FloatingCircles from '../components/FloatingCircles';
import LoadingAnimation from '../components/LoadingAnimation';
import FeedbackCard from '../components/FeedbackCard';
import feedbackData from '../data/feedback.json';

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const cardsPerPage = 6;
  const totalPages = Math.ceil(feedbackData.length / cardsPerPage);

  const currentFeedback = feedbackData.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-white text-gray-800">
      <LoadingAnimation />
      <FloatingCircles />
      
      {/* Header Section - Full Screen */}
      <section className="snap-start snap-always h-[100vh] flex flex-col items-center justify-center px-8 relative">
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

      {/* Feedback Section - Full Screen with Internal Scroll */}
      <section className="snap-start snap-always h-[100vh] flex flex-col px-8 py-8 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full h-full flex flex-col">
          <h2 className="text-4xl md:text-5xl font-semibold text-center mb-8 text-gray-900 flex-shrink-0">
            Thoughts That Shaped the Day
          </h2>
          
          <div className="flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
              {currentFeedback.map((feedback, index) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  index={index}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-end gap-4 pb-4">
              <button
                onClick={handlePrevious}
                disabled={currentPage === 0}
                className="group flex items-center justify-center w-12 h-12 bg-white/40 backdrop-blur-xl border border-white/50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 disabled:hover:scale-100"
                aria-label="Previous page"
              >
                <svg
                  className="w-5 h-5 text-gray-700 group-hover:-translate-x-1 transition-transform duration-300"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M15 19l-7-7 7-7"></path>
                </svg>
              </button>

              <button
                onClick={handleNext}
                disabled={currentPage === totalPages - 1}
                className="group flex items-center justify-center w-12 h-12 bg-white/40 backdrop-blur-xl border border-white/50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 disabled:hover:scale-100"
                aria-label="Next page"
              >
                <svg
                  className="w-5 h-5 text-gray-700 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>

            {/* Page Indicator */}
            <div className="flex justify-center gap-2 pb-8">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentPage
                      ? 'bg-gray-800 w-8'
                      : 'bg-gray-400 hover:bg-gray-600'
                  }`}
                  aria-label={`Go to page ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
