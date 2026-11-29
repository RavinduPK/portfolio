import { useState } from 'react';
import { personalData } from '../data/portfolioData';
import { cyberAudio } from '../utils/cyberAudio';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCV = (e) => {
    e.preventDefault();
    cyberAudio.playGlitchBurst();
    setDownloading(true);

    const link = document.createElement('a');
    link.href = '/Ravindu_Kalhara_CV.pdf';
    link.download = personalData.cv.downloadFileName || 'Ravindu_Kalhara_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloading(false);
    }, 3500);
  };

  return (
    <section id="hero">
      {/* Floating orbs */}
      <div className="orb orb1" aria-hidden="true" />
      <div className="orb orb2" aria-hidden="true" />
      <div className="orb orb3" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
          {personalData.eyebrow}
        </div>

        <h1 className="hero-title">
          {personalData.heroTitle.map((word, idx) => (
            <span key={idx} className="char-row">
              <span>{word}</span>
            </span>
          ))}
        </h1>

        <div className="hero-sub-row">
          <p className="hero-desc">{personalData.heroDescription}</p>
          <div className="hero-actions">
            <a
              href="#works"
              className="btn-main"
              onClick={(e) => handleScrollTo(e, '#works')}
            >
              <span>View Projects</span>
            </a>
            <a
              href="#contact"
              className="btn-ghost"
              onClick={(e) => handleScrollTo(e, '#contact')}
            >
              Let's Talk
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-left: Scroll Indicator */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <span className="scroll-txt">Scroll</span>
        <div className="scroll-bar" />
      </div>

      {/* Bottom-right: Download CV Button */}
      <div className="hero-cv-corner">
        <a
          href="/Ravindu_Kalhara_CV.pdf"
          download={personalData.cv.downloadFileName || 'Ravindu_Kalhara_CV.pdf'}
          className="hero-cv-btn"
          onClick={handleDownloadCV}
          title="Download Technical CV (PDF)"
          aria-label="Download Technical CV (PDF)"
        >
          <div className="hero-cv-icon-wrap" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </div>
          <div className="hero-cv-text">
            <span className="hero-cv-title">DOWNLOAD CV</span>
            <span className="hero-cv-sub">PDF · RESUME</span>
          </div>
          <span className="hero-cv-dot" aria-hidden="true" />
        </a>

        {downloading && (
          <div className="hero-cv-toast" role="status">
            <span>✓ Downloading CV...</span>
          </div>
        )}
      </div>
    </section>
  );
}
