import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from '@/components/LandingPage';
import CameraScreen from '@/components/CameraScreen';

export default function Index() {
  const [started, setStarted] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!started ? (
        <motion.div key="landing" exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
          <LandingPage onStart={() => setStarted(true)} />
        </motion.div>
      ) : (
        <motion.div key="camera" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
          <CameraScreen />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
