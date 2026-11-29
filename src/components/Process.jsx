import { useState, useRef, useEffect, useCallback } from 'react';
import { processSteps } from '../data/portfolioData';
import { cyberAudio } from '../utils/cyberAudio';

function ChevronLeft() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" />
      <rect x="14" y="4" width="4" height="16" />
    </svg>
  );
}

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const reelRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);
  const autoPlayTimerRef = useRef(null);

  // Update scroll boundaries and progress indicator
  const updateScrollState = useCallback(() => {
    const el = reelRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const currentScroll = el.scrollLeft;

    setCanScrollLeft(currentScroll > 12);
    setCanScrollRight(currentScroll < maxScroll - 12);
    setScrollProgress(maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0);

    // Calculate nearest active step
    const cards = el.querySelectorAll('.proc-card');
    if (!cards.length) return;

    let closestIdx = 0;
    let minDistance = Infinity;
    const containerLeft = el.getBoundingClientRect().left;

    cards.forEach((card, idx) => {
      const cardRect = card.getBoundingClientRect();
      const distance = Math.abs(cardRect.left - containerLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveStep(closestIdx);
  }, []);

  useEffect(() => {
    const el = reelRef.current;
    if (!el) return;
    updateScrollState();

    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  // Scroll to a specific step
  const scrollToStep = (index) => {
    const el = reelRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('.proc-card');
    if (!cards[index]) return;

    const targetPos = cards[index].offsetLeft - el.offsetLeft;
    el.scrollTo({ left: targetPos, behavior: 'smooth' });
    setActiveStep(index);
    cyberAudio.playScrambleTick();
  };

  // Step navigation (prev/next)
  const handleStepNav = (direction) => {
    const nextIdx = direction === 'next'
      ? Math.min(processSteps.length - 1, activeStep + 1)
      : Math.max(0, activeStep - 1);
    scrollToStep(nextIdx);
  };

  // Horizontal mouse wheel navigation
  const handleWheel = (e) => {
    const el = reelRef.current;
    if (!el) return;
    // Only intercept if horizontal movement or shifted
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // browser handles native deltaX
    if (e.shiftKey) return;

    // Gentle assist horizontal scroll
    if (Math.abs(e.deltaY) > 20) {
      el.scrollBy({ left: e.deltaY * 0.85, behavior: 'auto' });
    }
  };

  // Mouse drag to scroll
  const onMouseDown = (e) => {
    const el = reelRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeftPos.current = el.scrollLeft;
    el.classList.add('dragging');
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const el = reelRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    el.scrollLeft = scrollLeftPos.current - walk;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    const el = reelRef.current;
    if (el) el.classList.remove('dragging');
  };

  // Interactive Auto-Play animated feature
  useEffect(() => {
    if (!isAutoPlay || isHovered) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % processSteps.length;
        const el = reelRef.current;
        if (el) {
          const cards = el.querySelectorAll('.proc-card');
          if (cards[next]) {
            const targetPos = cards[next].offsetLeft - el.offsetLeft;
            el.scrollTo({ left: targetPos, behavior: 'smooth' });
          }
        }
        return next;
      });
    }, 4200);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlay, isHovered]);

  return (
    <section id="process">
      {/* Background Pipeline Laser Track */}
      <div className="proc-ambient-beam" aria-hidden="true" />

      {/* Top Header Row with Cyber Pipeline Tags */}
      <div className="proc-top rev">
        <div className="proc-header-meta">
          <div className="about-tag">
            <span className="live-dot" />
            Execution Pipeline
          </div>
          <span className="proc-stage-chip">
            Phase 0{activeStep + 1} of 0{processSteps.length}
          </span>
        </div>

        <h2 className="p-heading">
          <span className="outline">MY </span>PROCESS.
        </h2>

        <p className="proc-subtitle">
          A security-first, four-stage delivery pipeline engineered for scalable full-stack performance, continuous DevOps automation, and zero-trust resilience.
        </p>

        {/* Interactive Top Control Bar: Step Jump Tabs + Auto-Play + Arrow Navigation */}
        <div className="proc-controls-bar">
          {/* Stage Jump Pills */}
          <div className="proc-tabs-list" role="tablist" aria-label="Process stages">
            {processSteps.map((step, idx) => (
              <button
                key={step.title}
                type="button"
                role="tab"
                aria-selected={activeStep === idx}
                className={`proc-tab-btn ${activeStep === idx ? 'active' : ''}`}
                onClick={() => scrollToStep(idx)}
              >
                <span className="proc-tab-num">{step.stepNum}</span>
                <span className="proc-tab-label">{step.title}</span>
                {activeStep === idx && <span className="proc-tab-active-dot" />}
              </button>
            ))}
          </div>

          {/* Right Action Controls: Auto-flow toggle & Arrows */}
          <div className="proc-action-controls">
            <button
              type="button"
              className={`proc-autoplay-btn ${isAutoPlay ? 'playing' : 'paused'}`}
              onClick={() => {
                setIsAutoPlay((prev) => !prev);
                cyberAudio.playScrambleTick();
              }}
              title={isAutoPlay ? "Pause Auto-Flow" : "Enable Auto-Flow Animation"}
              aria-label={isAutoPlay ? "Pause Auto-Flow" : "Enable Auto-Flow"}
            >
              {isAutoPlay ? <PauseIcon /> : <PlayIcon />}
              <span>{isAutoPlay ? "AUTO FLOW" : "PAUSED"}</span>
              {isAutoPlay && !isHovered && <span className="proc-auto-timer-bar" />}
            </button>

            <div className="proc-nav-arrows">
              <button
                type="button"
                className={`proc-nav-btn prev ${!canScrollLeft ? 'disabled' : ''}`}
                onClick={() => handleStepNav('prev')}
                disabled={!canScrollLeft}
                aria-label="Previous process stage"
                title="Previous Stage"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                className={`proc-nav-btn next ${!canScrollRight ? 'disabled' : ''}`}
                onClick={() => handleStepNav('next')}
                disabled={!canScrollRight}
                aria-label="Next process stage"
                title="Next Stage"
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Pipeline Reel Track */}
      <div
        className="proc-reel-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          onMouseUp();
        }}
      >
        {/* Animated Connecting Pipeline Rail */}
        <div className="proc-pipeline-line" aria-hidden="true">
          <div className="proc-pipeline-pulse" />
        </div>

        <div
          ref={reelRef}
          className="proc-reel"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onWheel={handleWheel}
          tabIndex={0}
          role="region"
          aria-label="Horizontal Process Steps"
        >
          {processSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            const isCompleted = idx < activeStep;

            return (
              <div
                key={step.title}
                className={`proc-card rev d${idx + 1} ${isActive ? 'card-active' : ''} ${isCompleted ? 'card-completed' : ''}`}
                onClick={() => scrollToStep(idx)}
              >
                {/* Background Giant Watermark Step Number */}
                <span className="pc-watermark" aria-hidden="true">{step.stepNum}</span>

                {/* Top Card Meta Row */}
                <div className="pc-card-header">
                  <div className="pc-phase-badge">
                    <span className="pc-pulse-dot" />
                    <span>{step.phase}</span>
                  </div>
                  <div className="pc-step-order">0{idx + 1} / 0{processSteps.length}</div>
                </div>

                {/* Icon & Glow Spotlight */}
                <div className="pc-icon-row">
                  <div className="pc-icon-frame">
                    <span className="pc-icon-glyph">{step.icon}</span>
                  </div>
                  <div className="pc-metric-badge">{step.metric}</div>
                </div>

                {/* Title & Tagline */}
                <div className="pc-title-block">
                  <h3 className="pc-title">{step.title}</h3>
                  <div className="pc-tagline">{step.tagline}</div>
                </div>

                {/* Description */}
                <p className="pc-desc">{step.desc}</p>

                {/* Technical Deliverables / Highlights Pills */}
                {step.deliverables && (
                  <div className="pc-deliverables">
                    <div className="pc-deliverables-label">Key Milestones:</div>
                    <div className="pc-pills-row">
                      {step.deliverables.map((item) => (
                        <span key={item} className="pc-pill">
                          <span className="pc-pill-dot" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Bottom Step Progression Footer */}
                <div className="pc-card-footer">
                  <div className="pc-status-label">
                    {isActive ? (
                      <span className="pc-status-active">● Active Stage</span>
                    ) : isCompleted ? (
                      <span className="pc-status-done">✓ Verified</span>
                    ) : (
                      <span className="pc-status-next">Next Phase</span>
                    )}
                  </div>

                  {idx < processSteps.length - 1 ? (
                    <button
                      type="button"
                      className="pc-next-stage-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        scrollToStep(idx + 1);
                      }}
                      aria-label={`Jump to ${processSteps[idx + 1].title}`}
                    >
                      <span>Stage 0{idx + 2}</span>
                      <ChevronRight />
                    </button>
                  ) : (
                    <span className="pc-finish-flag">🏁 Final Launch</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Interactive Progress Scrubber */}
      <div className="proc-footer-tracker rev d2">
        <div className="proc-drag-hint">
          <span className="proc-drag-icon">↔</span>
          <span>Click &amp; Drag or Scroll Horizontally</span>
        </div>

        <div
          className="proc-scrubber-track"
          onClick={(e) => {
            const el = reelRef.current;
            if (!el) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            const maxScroll = el.scrollWidth - el.clientWidth;
            el.scrollTo({ left: ratio * maxScroll, behavior: 'smooth' });
          }}
          title="Click to seek process pipeline"
        >
          <div
            className="proc-scrubber-fill"
            style={{ width: `${Math.max(12, scrollProgress)}%` }}
          />
        </div>

        <div className="proc-stage-counter">
          <span>{Math.round(scrollProgress)}% PIPELINE COMPLETED</span>
        </div>
      </div>
    </section>
  );
}
