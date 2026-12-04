import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, GitBranch, Layers } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES, SKILL_GROUPS } from '../data/projects';

export default function Overlay({ onSelectProject, onMeasureHeight }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const containerRef = useRef(null);
  const filterTriggeredRef = useRef(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { All: PROJECTS.length };
    for (const cat of PROJECT_CATEGORIES) {
      if (cat !== 'All') {
        counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
      }
    }
    return counts;
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !onMeasureHeight) return undefined;

    const notify = () => {
      const height = el.scrollHeight;
      if (height > 0) {
        onMeasureHeight(height, filterTriggeredRef.current);
        filterTriggeredRef.current = false;
      }
    };

    notify();

    const observer = new ResizeObserver(() => {
      notify();
    });
    observer.observe(el);
    window.addEventListener('resize', notify);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', notify);
    };
  }, [onMeasureHeight, filteredProjects.length]);

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;
    filterTriggeredRef.current = true;
    setActiveCategory(category);
  };

  const scrollToId = (e, id) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('scrollToSection', { detail: id }));
  };

  return (
    <div ref={containerRef} className="overlay-container">
      <nav className="nav">
        <div className="nav-logo">Maddila Santhosh Kumar</div>
        <div className="nav-links">
          <a href="#projects" onClick={(e) => scrollToId(e, 'projects')}>
            Projects
          </a>
          <a href="#skills" onClick={(e) => scrollToId(e, 'skills')}>
            Skills
          </a>
          <a href="https://github.com/Santhosh939s" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/santhosh939s/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="section hero-section" style={{ marginTop: '10vh' }}>
        <div className="hero-tag">
          <span></span>AI Systems Engineer • Full-Stack Developer • Cybersecurity &amp; DevSecOps
        </div>
        <h1 className="hero-name">
          Maddila
          <br />
          <em>Santhosh Kumar</em>
        </h1>
        <p className="hero-summary">
          Computer Science engineer building distributed AI systems, zero-knowledge cryptographic platforms, automated
          DevSecOps pipelines, and full-stack web &amp; mobile applications.
        </p>
        <div className="btn-group">
          <a href="#projects" onClick={(e) => scrollToId(e, 'projects')} className="btn btn-primary">
            View 15 Projects
          </a>
          <a href="#contact" onClick={(e) => scrollToId(e, 'contact')} className="btn btn-outline">
            Get In Touch
          </a>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects" style={{ marginTop: '12vh' }}>
        <div className="projects-header">
          <div>
            <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
              Flagship <em>Projects</em>
            </h2>
            <p className="projects-subtitle">
              15 curated engineering builds spanning AI orchestration, zkML, DevSecOps, cryptography, and full-stack systems.
            </p>
          </div>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'filter-pill-active' : ''}`}
              onClick={() => handleCategoryChange(category)}
            >
              {category} <span className="filter-count">{categoryCounts[category]}</span>
            </button>
          ))}
        </div>

        <div className="grid projects-grid">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className={`glass-card project-card ${project.featured ? 'project-card-featured' : ''}`}
            >
              <div className="project-card-top">
                <span className="project-id-badge">
                  #{project.id} · {project.domain}
                </span>
                {project.featured && <span className="project-featured-badge">★ Flagship</span>}
              </div>

              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.summary}</p>

              <div className="project-tags">
                {project.tags.map((tag, idx) => (
                  <span key={tag} className={`tag ${idx === 0 ? 'tag-gold' : ''}`}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <div className="project-links">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-arrow"
                    >
                      <ExternalLink size={14} />
                      {project.liveLabel}
                    </a>
                  ) : (
                    <span className="project-env-label">{project.liveLabel}</span>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-arrow project-arrow-muted"
                  >
                    <GitBranch size={14} />
                    Repo
                  </a>
                </div>

                <button
                  type="button"
                  className="project-details-btn"
                  onClick={() => onSelectProject?.(project)}
                >
                  <Layers size={14} />
                  Architecture →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="section" id="skills" style={{ marginTop: '12vh' }}>
        <h2 className="section-title">
          Technical <em>Skills</em>
        </h2>
        <div className="grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="glass-card">
              <h3 style={{ marginBottom: '1rem', color: '#ff8c00' }}>{group.title}</h3>
              <p style={{ color: '#bbb', lineHeight: '1.6', whiteSpace: 'pre-line', margin: 0 }}>{group.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certs */}
      <section className="section" style={{ marginTop: '12vh' }}>
        <h2 className="section-title">
          Educational <em>Background</em>
        </h2>
        <div className="grid">
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>SRM University AP</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>B.Tech in Computer Science and Engineering</p>
            <div className="tag">Amaravati</div>
            <div className="tag">2023 – 2027</div>
            <div className="tag tag-gold">CGPA: 8.40/10 (Till 6th sem)</div>
          </div>
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>MGM Junior College</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>Intermediate (MPC) - Class XII</p>
            <div className="tag">Tirupati</div>
            <div className="tag">2021 – 2023</div>
            <div className="tag tag-gold">Grade: 94.8%</div>
          </div>
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>MGM EM High School</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>Secondary Education - Class X</p>
            <div className="tag">Tirupati</div>
            <div className="tag">2020 – 2021</div>
            <div className="tag tag-gold">Grade: 99.8%</div>
          </div>
        </div>

        <h2 className="section-title" style={{ marginTop: '12vh' }}>
          Global <em>Certifications</em>
        </h2>
        <div className="grid">
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>Oracle Java SE 17 Developer</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>Oracle (1Z0-829)</p>
            <a
              href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=8769B1A027E8E4706E07E51DD15F7DB45402081AF337C4BDFE8AF3E2BEB6BD51"
              target="_blank"
              rel="noreferrer"
              className="project-arrow"
            >
              View Certificate →
            </a>
          </div>
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>SAP Generative AI Developer</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>SAP Certified</p>
            <a
              href="https://drive.google.com/file/d/1bKvi9haLrB8BtUodWOXlZtU4eO7zOeUI/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="project-arrow"
            >
              View Certificate →
            </a>
          </div>
          <div className="glass-card">
            <h3 style={{ marginBottom: '0.5rem', color: '#ff8c00' }}>Quantum Valley Hackathon 2025</h3>
            <p style={{ marginBottom: '1rem', color: '#bbb' }}>Hackathon Event</p>
            <a
              href="https://drive.google.com/file/d/1X1EQSnwGytrIxBtmSEVcOU93KRPeLh1E/view"
              target="_blank"
              rel="noreferrer"
              className="project-arrow"
            >
              View Document →
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section" style={{ minHeight: '80vh', marginTop: '10vh' }}>
        <h2 className="section-title" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
          Let&apos;s build
          <br />
          <em>something</em>
          <br />
          together.
        </h2>
        <p style={{ color: '#bbb', maxWidth: '500px', lineHeight: '1.6', marginBottom: '2rem' }}>
          Open to internships, collaborations, and interesting projects. Drop a message — I&apos;d love to connect and
          create.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4rem',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <div style={{ flex: '1', minWidth: '300px', maxWidth: '400px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a
                href="mailto:ms9390034298@gmail.com"
                className="glass-card"
                style={{
                  textDecoration: 'none',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#bbb',
                      marginBottom: '0.3rem',
                    }}
                  >
                    Email
                  </div>
                  <div style={{ color: '#e0e0e0', fontSize: '1rem' }}>ms9390034298@gmail.com</div>
                </div>
                <div style={{ color: '#ff8c00' }}>↗</div>
              </a>
              <a
                href="tel:+919391220057"
                className="glass-card"
                style={{
                  textDecoration: 'none',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#bbb',
                      marginBottom: '0.3rem',
                    }}
                  >
                    Phone
                  </div>
                  <div style={{ color: '#e0e0e0', fontSize: '1rem' }}>+91-9391220057</div>
                </div>
                <div style={{ color: '#ff8c00' }}>↗</div>
              </a>
              <a
                href="https://www.linkedin.com/in/santhosh939s/"
                target="_blank"
                rel="noreferrer"
                className="glass-card"
                style={{
                  textDecoration: 'none',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#bbb',
                      marginBottom: '0.3rem',
                    }}
                  >
                    LinkedIn
                  </div>
                  <div style={{ color: '#e0e0e0', fontSize: '1rem' }}>santhosh939s</div>
                </div>
                <div style={{ color: '#ff8c00' }}>↗</div>
              </a>
              <a
                href="https://github.com/Santhosh939s"
                target="_blank"
                rel="noreferrer"
                className="glass-card"
                style={{
                  textDecoration: 'none',
                  padding: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#bbb',
                      marginBottom: '0.3rem',
                    }}
                  >
                    GitHub
                  </div>
                  <div style={{ color: '#e0e0e0', fontSize: '1rem' }}>Santhosh939s</div>
                </div>
                <div style={{ color: '#ff8c00' }}>↗</div>
              </a>
            </div>
          </div>

          <div
            className="glass-card"
            style={{
              flex: '1',
              minWidth: '300px',
              maxWidth: '400px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1.5rem',
              border: '1px solid rgba(255,140,0,0.2)',
              background: 'linear-gradient(145deg, rgba(25,25,30,0.6) 0%, rgba(255,140,0,0.05) 100%)',
            }}
          >
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(255, 140, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(255,140,0,0.3)',
                boxShadow: '0 0 30px rgba(255,140,0,0.2)',
              }}
            >
              <span style={{ fontSize: '2.5rem' }}>🚀</span>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#e0e0e0' }}>Status: Available</h3>
              <p style={{ fontSize: '0.9rem', color: '#aaa', lineHeight: '1.5' }}>
                Currently seeking SDE intern roles and freelance web development opportunities.
              </p>
            </div>
            <a href="mailto:ms9390034298@gmail.com" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
              Say Hello
            </a>
          </div>
        </div>

        <div style={{ marginTop: '5rem', textAlign: 'center', color: '#bbb', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
          © 2026 · Crafted with code &amp; creativity
        </div>
      </section>
    </div>
  );
}
