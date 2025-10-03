interface GlassCardProps {
  name: string;
  quote: string;
}

const GlassCard = ({ name, quote }: GlassCardProps) => {
  return (
    <div className="group relative min-w-[420px] h-[280px] p-8 transform transition-all duration-700 ease-out hover:scale-105 hover:-translate-y-2">
      {/* Glass card with enhanced effects */}
      <div className="relative h-full w-full backdrop-blur-3xl bg-gradient-to-br from-white/30 via-white/20 to-white/10 border border-white/40 rounded-3xl shadow-2xl shadow-gray-300/20 overflow-hidden">
        
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-50"></div>
        
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[400%] transition-transform duration-1000"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between">
          {/* Quote section */}
          <div className="flex-1 flex items-center">
            <blockquote className="text-gray-800 leading-relaxed text-lg font-medium italic transform transition-all duration-500 group-hover:text-gray-900">
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>
          
          {/* Name section */}
          <div className="mt-6 pt-6 border-t border-white/30">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <h3 className="font-bold text-gray-900 text-xl transform transition-all duration-500 group-hover:scale-105">
                  {name}
                </h3>
              </div>
            </div>
          </div>
        </div>
        
        {/* Floating decoration elements */}
        <div className="absolute top-4 right-4 w-2 h-2 bg-gradient-to-br from-pink-300/60 to-purple-300/60 rounded-full animate-pulse"></div>
        <div className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-gradient-to-br from-blue-300/60 to-pink-300/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-4 w-1 h-1 bg-gradient-to-br from-purple-300/60 to-blue-300/60 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Enhanced shadow that moves with hover */}
      <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-gray-200/40 to-gray-300/40 blur-xl transform transition-all duration-700 group-hover:blur-2xl group-hover:scale-110 opacity-60 group-hover:opacity-80"></div>
    </div>
  );
};

export default GlassCard;