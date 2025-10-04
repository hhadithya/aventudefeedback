'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import FloatingCircles from '../components/FloatingCircles';
import LoadingAnimation from '../components/LoadingAnimation';
import FeedbackCard from '../components/FeedbackCard';
import feedbackData from '../data/feedback.json';

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const cardsPerPage = isMobile ? 4 : 6;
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

  // Swipe detection functions
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
    if (isRightSwipe && currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll bg-white text-gray-800">
      <LoadingAnimation />
      <FloatingCircles />
      
      {/* Header Section - Full Screen */}
      <section className="snap-start snap-always h-[100vh] flex flex-col items-center justify-center px-4 md:px-8 relative overflow-hidden">
        <div className="relative z-20 text-center max-w-4xl mx-auto">
          <div className="mb-6 md:mb-8">
            <Image
              src="/Images/logo.png"
              alt="Aventude Logo"
              width={200}
              height={67}
              priority
              className="mx-auto w-[200px] md:w-[300px] h-auto"
            />
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light mb-6 md:mb-8 text-gray-900 px-4">
            Software Engineering in the AI Era
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-800 mb-12 md:mb-16 max-w-2xl mx-auto leading-relaxed px-4">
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
      <section className="snap-start snap-always h-[100vh] flex flex-col items-center justify-start px-2 sm:px-4 md:px-8 py-2 sm:py-3 md:py-6 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto w-full h-full flex flex-col">
          {/* Header - Fixed Space */}
          <div className="flex-shrink-0 mb-1 sm:mb-2 md:mb-4 mt-5">
            <h2 className="text-xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-center text-[#081F42] leading-tight">
              Thoughts That Shaped<br className="md:hidden" /> the Day
            </h2>
          </div>
          
          {/* Cards Grid - Controlled Height */}
          <div className="flex-1 min-h-0 overflow-y-auto md:overflow-y-visible">
            <div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6 w-full h-full p-1 sm:p-2 md:p-4 pr-0 md:pr-0 content-start"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {currentFeedback.map((feedback, index) => (
                <FeedbackCard
                  key={feedback.id}
                  feedback={feedback}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Navigation - Guaranteed Space at Bottom */}
          <div className="flex-shrink-0 w-full min-h-[24px] sm:min-h-[32px] md:min-h-[50px] md:pt-12 lg:pt-0 sm:pt-0">
            {/* Mobile: Card Counter + Swipe Hint | Desktop: Indicators + Arrow Buttons */}
            <div className="flex items-center justify-center md:justify-between w-full relative z-20">
              {/* Empty space for balance - Desktop only */}
              <div className="hidden md:block w-[104px]"></div>

              {/* Mobile: Card Counter */}
              <div className="md:hidden flex flex-col items-center gap-1">
                <div className="bg-white/40 backdrop-blur-xl border border-white/50 rounded-full px-3 py-1 shadow-lg">
                  <span className="text-sm font-medium text-[#081F42]">
                    {currentPage + 1} / {totalPages}
                  </span>
                </div>
                <p className="text-xs text-gray-600">Swipe to navigate</p>
              </div>

              {/* Desktop: Page Indicators */}
              <div className="hidden md:flex justify-center gap-2">
                {Array.from({ length: totalPages }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentPage
                        ? 'bg-[#081F42] w-6.5'
                        : 'bg-gray-400 hover:bg-gray-600'
                    }`}
                    aria-label={`Go to page ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Buttons - Desktop Only */}
              <div className="hidden md:flex items-center gap-4">
                <button
                  onClick={handlePrevious}
                  disabled={currentPage === 0}
                  className="group flex items-center justify-center w-10 h-10 md:w-10 md:h-10 bg-white/40 backdrop-blur-xl border border-white/50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 disabled:hover:scale-100"
                  aria-label="Previous page"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:-translate-x-1 transition-transform duration-300"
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
                  className="group flex items-center justify-center w-10 h-10 md:w-10 md:h-10 bg-white/40 backdrop-blur-xl border border-white/50 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 disabled:hover:scale-100"
                  aria-label="Next page"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5 text-gray-700 group-hover:translate-x-1 transition-transform duration-300"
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
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section - Full Screen */}
      <section className="snap-start snap-always h-[100vh] flex flex-col items-end justify-end relative z-10">
        <div className="w-full bg-white/40 backdrop-blur-xl border-t border-white/50 rounded-t-[30px] md:rounded-t-[50px] shadow-2xl p-6 md:p-12 lg:p-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 max-w-7xl mx-auto">
            
            {/* Left Side - Content */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 md:mb-4 text-gray-900">
                With Gratitude
              </h2>
              
              <div className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-700 leading-relaxed max-w-2xl mx-auto md:mx-0">
                <p>
                  We extend our heartfelt gratitude to the <span className="font-semibold text-gray-900">Aventude team</span> for organizing this incredible workshop on Software Engineering in the AI Era.
                </p>
                
                <p>
                  Your dedication, expertise, and passion for empowering the next generation of engineers have truly inspired us.
                </p>
                
                <p className="text-base md:text-lg font-semibold text-gray-900 pt-2 md:pt-3">
                  Thank you, from the hearts of
                </p>
                
                <p className="text-lg md:text-xl lg:text-2xl font-bold bg-gradient-to-r from-[#df3552] via-[#9c3066] to-[#663592] bg-clip-text text-transparent">
                  FIT 22
                </p>
                
                <p className="text-xs md:text-sm text-gray-700">
                  Faculty of Information Technology<br />
                  University of Moratuwa
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="mt-4 md:mt-6 flex gap-2 justify-center md:justify-start">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{
                      backgroundColor: ['#df3552', '#9c3066', '#663592', '#382bc1', '#ccc1d6'][i],
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right Side - Logo */}
            <div className="flex-shrink-0">
              <Image
                src="/Images/batch-logo.png"
                alt="B22 Batch Logo"
                width={280}
                height={280}
                className="object-contain w-[150px] md:w-[200px] lg:w-[280px] h-auto"
              />
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
