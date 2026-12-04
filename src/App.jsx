import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll } from '@react-three/drei';
import { useCallback, useEffect, useRef, useState } from 'react';
import SpaceScene from './components/SpaceScene';
import Overlay from './components/Overlay';
import ProjectModal from './components/ProjectModal';
import './index.css';

function ScrollManager({ pendingSectionRef }) {
  const scroll = useScroll();

  useEffect(() => {
    const scrollToElement = (targetId) => {
      const element = document.getElementById(targetId);
      if (element && scroll && scroll.el) {
        const top = element.getBoundingClientRect().top + scroll.el.scrollTop;
        scroll.el.scrollTop = top;
      }
    };

    const handleScrollEvent = (e) => {
      scrollToElement(e.detail);
    };

    window.addEventListener('scrollToSection', handleScrollEvent);

    let timerId;
    if (pendingSectionRef.current) {
      const target = pendingSectionRef.current;
      pendingSectionRef.current = null;
      timerId = window.setTimeout(() => {
        scrollToElement(target);
      }, 60);
    }

    return () => {
      window.removeEventListener('scrollToSection', handleScrollEvent);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [scroll, pendingSectionRef]);

  return null;
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [pages, setPages] = useState(11.5);
  const pendingSectionRef = useRef(null);

  const handleMeasureHeight = useCallback((contentHeight, isFilterChange) => {
    const viewportHeight = window.innerHeight || 1;
    const neededPages = Math.max(4, Math.ceil((contentHeight / viewportHeight) * 10) / 10 + 0.25);

    setPages((prev) => {
      if (Math.abs(neededPages - prev) < 0.2) {
        return prev;
      }
      if (isFilterChange) {
        pendingSectionRef.current = 'projects';
      }
      return neededPages;
    });
  }, []);

  return (
    <>
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ScrollControls key={pages} pages={pages} damping={0.25}>
            <ScrollManager pendingSectionRef={pendingSectionRef} />
            <Scroll>
              <SpaceScene />
            </Scroll>
            <Scroll html style={{ width: '100%' }}>
              <Overlay
                onSelectProject={setSelectedProject}
                onMeasureHeight={handleMeasureHeight}
              />
            </Scroll>
          </ScrollControls>
        </Canvas>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
