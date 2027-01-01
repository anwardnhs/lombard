import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Behaviour and copy unchanged. Colours restyled to the Broad Street
   palette: Mauve Shadow panel, White text, Rosewood accept button. */
const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('broadstreet_cookie_consent');
    if (!consent) {
      // Delay showing it slightly for better UX
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('broadstreet_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const declineCookies = () => {
    localStorage.setItem('broadstreet_cookie_consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="cookie-notice fixed bottom-4 left-4 right-4 md:left-auto md:w-[460px] z-[100]"
        >
          <div className="bg-[#533745] text-[#FFFFFF] p-6 shadow-sm flex flex-col gap-6">
            <div className="flex-1">
              <h3 className="font-sans text-xl mb-2">We value your privacy</h3>
              <p className="text-sm text-[#FFFFFF]/70 leading-relaxed">
                We store your preference on this device. Read our <a href="/cookies" className="underline decoration-[#AB4E68] decoration-2 underline-offset-4 hover:text-[#FFFFFF] transition-colors">Cookie Policy</a> for information about cookies.
              </p>
            </div>
            <div className="flex gap-4 shrink-0 w-full">
              <button
                onClick={declineCookies}
                className="flex-1 px-6 py-3 border border-[#FFFFFF]/40 text-[#FFFFFF] text-xs uppercase tracking-widest hover:bg-[#FFFFFF]/10 transition-colors"
              >
                Decline
              </button>
              <button
                onClick={acceptCookies}
                className="flex-1 px-6 py-3 bg-[#AB4E68] text-[#FFFFFF] text-xs uppercase tracking-widest hover:bg-[#533745] transition-colors"
              >
                Accept
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
