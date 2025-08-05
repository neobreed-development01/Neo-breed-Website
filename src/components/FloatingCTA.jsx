import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, X, Calendar } from 'lucide-react';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true);
      }
    }, 10000); // Show after 10 seconds

    return () => clearTimeout(timer);
  }, [isDismissed]);

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
  };

  if (!isVisible || isDismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="bg-glass-card border border-green-500/30 rounded-2xl p-6 shadow-2xl max-w-sm relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-2 right-2 w-8 h-8 bg-green-500/10 rounded-full blur-lg animate-pulse"></div>
        <div className="absolute bottom-2 left-2 w-6 h-6 bg-green-400/8 rounded-full blur-md animate-pulse" style={{animationDelay: '1s'}}></div>
        
        {/* Close button */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-6 h-6 bg-primary-800/50 hover:bg-primary-700 rounded-full flex items-center justify-center transition-colors"
        >
          <X className="w-3 h-3 text-white" />
        </button>
        
        <div className="relative z-10">
          {/* Urgency indicator */}
          <div className="inline-flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded-full mb-4 border border-red-500/30">
            <span className="text-red-400 text-xs font-medium">🔥 Limited Time</span>
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2">
            Free Strategy Call
          </h3>
          
          <p className="text-text-secondary text-sm mb-4">
            Get personalized business advice from our experts. Book your free 30-minute call now!
          </p>
          
          <div className="flex flex-col gap-2">
            <Link
              to="/contact"
              className="btn-primary group text-sm px-4 py-3 w-full"
              onClick={() => setIsDismissed(true)}
            >
              Book Free Call
              <Calendar className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
            </Link>
            
            <a
              href="tel:+27791770676"
              className="btn-secondary group text-sm px-4 py-3 w-full"
              onClick={() => setIsDismissed(true)}
            >
              Call Now
              <Phone className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
            </a>
          </div>
          
          <p className="text-xs text-text-secondary mt-3 text-center">
            💎 No obligations • ⚡ Instant value
          </p>
        </div>
      </div>
    </div>
  );
};

export default FloatingCTA;
