import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
// Self-hosted fonts: Literata (with optical sizes) for headings, Source Sans 3 for text and interface.
import '@fontsource-variable/literata/opsz.css';
import '@fontsource-variable/source-sans-3/wght.css';
import './styles.css';
import App from './App';
import { ProgressProvider } from './lib/progress';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </MotionConfig>
  </StrictMode>,
);
