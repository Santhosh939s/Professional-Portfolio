import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll } from '@react-three/drei';
import { useCallback, useEffect, useRef, useState } from 'react';
import SpaceScene from './components/SpaceScene';
import Overlay from './components/Overlay';
import ProjectModal from './components/ProjectModal';
import './index.css';

function ScrollManager({ pages, pendingSectionRef }) {
  const scroll = useScroll();

  useEffect(() => {
    const scrollToElement = (targetId) => {
      const element = document.getElementById(targetId);
      const overlayEl = document.querySelector('.overlay-container');
      if (element && overlayEl && scroll && scroll.el) {
        const top = Math.max(
          0,
          element.getBoundingClientRect().top - overlayEl.getBoundingClientRect().top - 24
        );
        scroll.el.scrollTop = top;
      }
    };

    const handleScrollEvent = (e) => {
      scrollToElement(e.detail);
    };

    window.addEventListener('scrollToSection', handleScrollEvent);

    let raf1;
    let raf2;
    let raf3;
    if (pendingSectionRef.current) {
      const target = pendingSectionRef.current;
      pendingSectionRef.current = null;
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          raf3 = window.requestAnimationFrame(() => {
            scrollToElement(target);
          });
        });
      });
    }

    return () => {
      window.removeEventListener('scrollToSection', handleScrollEvent);
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (raf3) window.cancelAnimationFrame(raf3);
    };
  }, [scroll, pages, pendingSectionRef]);

  return null;
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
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
          <ScrollControls pages={pages} damping={0.25}>
            <ScrollManager pages={pages} pendingSectionRef={pendingSectionRef} />
            <Scroll>
              <SpaceScene />
            </Scroll>
            <Scroll html style={{ width: '100%' }}>
              <Overlay
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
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
