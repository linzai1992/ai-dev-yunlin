'use client';

import { motion } from 'framer-motion';

const NewImageSlide = () => {
  return (
    <div className="slide-content">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full h-full flex items-center justify-center"
      >
        <img 
          src="https://oci-useast-backend-public.dupdub.com/subtitles/image/11e07e5a-a6e7-4a82-8da0-8de21bce679e.jpeg"
          alt="Presentation Image"
          className="max-w-full max-h-full object-contain"
          style={{ maxHeight: '80vh' }}
        />
      </motion.div>
    </div>
  );
};

export default NewImageSlide;