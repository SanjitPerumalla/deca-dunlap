<template>
  <main>
    <!-- Hero -->
    <section class="hero" data-scroll-shrink>
      <div class="hero-bg">
        <div class="blob blob-1" data-parallax="0.15"></div>
        <div class="blob blob-2" data-parallax="-0.1"></div>
        <div class="blob blob-3" data-parallax="0.08"></div>
        <div class="grid-lines"></div>
      </div>

      <div class="hero-inner">
        <div class="hero-content reveal">
          <span class="eyebrow">Dunlap High School Chapter</span>
          <h1>Emerging Leaders. <span class="highlight gold-text">Real-World Business.</span></h1>
          <p class="hero-sub">
            Dunlap DECA prepares emerging leaders and entrepreneurs in marketing,
            finance, hospitality, and management through competitive events,
            professional development, and hands-on business experience.
          </p>
          <div class="hero-buttons">
            <RouterLink to="/join" class="btn btn-gold" v-magnetic>Join Dunlap DECA</RouterLink>
            <RouterLink to="/about" class="btn btn-outline" v-magnetic>What is DECA?</RouterLink>
          </div>
        </div>

        <div class="hero-visual reveal-scale delay-2" data-parallax="-0.06">
          <div class="orbit-showcase">
            <div class="orbit-ring ring-1"></div>
            <div class="orbit-ring ring-2"></div>
            <div class="orbit-ring ring-3"></div>
            <div class="orbit-core glass shimmer">
              <img :src="decaLogo" alt="DECA Logo" class="orbit-logo" />
            </div>
            <div class="orbit-chip chip-1"><span>Marketing</span></div>
            <div class="orbit-chip chip-2"><span>Finance</span></div>
            <div class="orbit-chip chip-3"><span>Hospitality</span></div>
            <div class="orbit-chip chip-4"><span>Entrepreneurship</span></div>
          </div>
        </div>
      </div>

      <div class="scroll-cue reveal delay-4">
        <span>Scroll</span>
        <div class="scroll-cue-line"></div>
      </div>
    </section>

    <!-- Marquee of competitive event categories -->
    <div class="marquee-strip">
      <div class="marquee-track">
        <span v-for="n in 2" :key="n" class="marquee-set">
          <span class="marquee-item" v-for="cat in eventCategories" :key="cat">{{ cat }}</span>
        </span>
      </div>
    </div>

    <!-- Highlights -->
    <section class="section">
      <div class="container">
        <h2 class="section-title reveal">Why Join Dunlap DECA</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          DECA is the premier organization for high school students interested in
          business, with competitive events, leadership development, and a path
          from chapter conferences all the way to ICDC.
        </p>
        <div class="grid-3">
          <div class="card reveal delay-1" @mousemove="tilt" @mouseleave="resetTilt">
            <div class="card-icon"></div>
            <h3>Compete in Business</h3>
            <p class="card-text">
              Choose from dozens of competitive events across marketing, finance,
              hospitality, entrepreneurship, and management at district, state,
              and international levels.
            </p>
          </div>
          <div class="card reveal delay-2" @mousemove="tilt" @mouseleave="resetTilt">
            <div class="card-icon"></div>
            <h3>Build Real Skills</h3>
            <p class="card-text">
              Practice public speaking, financial literacy, and professional
              networking while building a portfolio that stands out on college
              and career applications.
            </p>
          </div>
          <div class="card reveal delay-3" @mousemove="tilt" @mouseleave="resetTilt">
            <div class="card-icon"></div>
            <h3>Lead & Grow</h3>
            <p class="card-text">
              Step into officer and committee roles, run chapter projects, and
              represent Dunlap High School at conferences across Illinois and
              nationally.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="section stats-section">
      <div class="stats-bg" data-parallax="0.06"></div>
      <div class="container stats-inner">
        <div class="stat reveal delay-1">
          <span class="stat-number gold-text"><AnimatedCounter :target="60" suffix="+" /></span>
          <span class="stat-label">Active Members</span>
        </div>
        <div class="stat reveal delay-2">
          <span class="stat-number gold-text"><AnimatedCounter :target="20" suffix="+" /></span>
          <span class="stat-label">Competitive Events Offered</span>
        </div>
        <div class="stat reveal delay-3">
          <span class="stat-number gold-text"><AnimatedCounter :target="8" /></span>
          <span class="stat-label">Officer & Committee Roles</span>
        </div>
        <div class="stat reveal delay-4">
          <span class="stat-number gold-text"><AnimatedCounter :target="1" /></span>
          <span class="stat-label">Dunlap High School Chapter</span>
        </div>
        <p class="stats-note reveal delay-4">
          * Figures shown are placeholders. Replace with the chapter's real numbers before publishing.
        </p>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section">
      <div class="container cta-inner">
        <h2 class="reveal">Ready to Build Your Future in Business?</h2>
        <div class="divider"></div>
        <p class="reveal">
          Whether you're into marketing, finance, hospitality, or entrepreneurship,
          there's a place for you in Dunlap DECA. Come to a meeting, meet the
          officers, and see what we're building.
        </p>
        <RouterLink to="/join" class="btn btn-gold reveal" v-magnetic>Get Involved</RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useCardTilt } from '@/composables/useCardTilt'
import { useParallax } from '@/composables/useParallax'
import { useScrollProgress } from '@/composables/useScrollProgress'
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import decaLogo from '@/assets/deca-logo.png'

useScrollReveal()
useParallax()
useScrollProgress()
const { tilt, resetTilt } = useCardTilt()

const eventCategories = [
  'Business Management', 'Marketing', 'Finance', 'Hospitality & Tourism',
  'Entrepreneurship', 'Personal Financial Literacy', 'Business Law',
  'Principles of Business', 'Team Decision Making', 'Integrated Marketing',
]
</script>

<style scoped>
.hero {
  --p: 0;
  position: relative;
  min-height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-inner {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 4rem;
  padding: 4rem 2rem;
  /* Apple-style dissolve as the page scrolls past the hero */
  opacity: calc(1 - var(--p) * 1.1);
  transform: scale(calc(1 - var(--p) * 0.1)) translateY(calc(var(--p) * -40px));
  will-change: transform, opacity;
}

@media (prefers-reduced-motion: reduce) {
  .hero-inner { opacity: 1; transform: none; }
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: -1;
  background: linear-gradient(135deg, rgba(0, 83, 155, 0.06), rgba(201, 169, 97, 0.05));
}

.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 83, 155, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 83, 155, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at center, black 0%, transparent 75%);
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.2;
}

.blob-1 {
  width: 45vw;
  height: 45vw;
  max-width: 620px;
  max-height: 620px;
  background: var(--navy);
  top: -18vw;
  right: -12vw;
  animation: blob-float 9s ease-in-out infinite;
}

.blob-2 {
  width: 38vw;
  height: 38vw;
  max-width: 500px;
  max-height: 500px;
  background: var(--gold);
  bottom: -14vw;
  left: -10vw;
  animation: blob-float 11s ease-in-out infinite reverse;
}

.blob-3 {
  width: 30vw;
  height: 30vw;
  max-width: 420px;
  max-height: 420px;
  background: var(--navy-light);
  top: 40%;
  left: 50%;
  opacity: 0.1;
  animation: blob-float-center 13s ease-in-out infinite;
}

@keyframes blob-float {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-26px) scale(1.05); }
}

@keyframes blob-float-center {
  0%, 100% { transform: translate(-50%, -50%) translateY(0) scale(1); }
  50% { transform: translate(-50%, -50%) translateY(-26px) scale(1.05); }
}

.hero-content { flex: 1.2; }

.hero h1 {
  font-size: 3.4rem;
  font-weight: 800;
  margin-bottom: 1.2rem;
  color: var(--text-dark);
}

.hero-sub {
  color: var(--gray);
  font-size: 1.15rem;
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 560px;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-visual { flex: 1; display: flex; justify-content: center; }

/* ── Orbit showcase ───────────────────────────────────────────────────────── */
.orbit-showcase {
  position: relative;
  width: 360px;
  height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orbit-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(0, 83, 155, 0.28);
}

.ring-1 { inset: 0; animation: orbit-spin 34s linear infinite; }
.ring-2 { inset: 34px; border-color: rgba(201, 169, 97, 0.4); animation: orbit-spin 24s linear infinite reverse; }
.ring-3 { inset: 68px; animation: orbit-spin 42s linear infinite; }

@keyframes orbit-spin {
  to { transform: rotate(360deg); }
}

.orbit-core {
  position: relative;
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: var(--white);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 24px 60px rgba(0, 48, 92, 0.3);
  animation: mark-float 5s ease-in-out infinite;
  z-index: 2;
}

.orbit-logo {
  width: 60%;
  height: 60%;
  object-fit: contain;
}

@keyframes mark-float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-14px); }
}

.orbit-chip {
  position: absolute;
  background: var(--white);
  border: 1px solid #e5e9f0;
  border-radius: 20px;
  padding: 0.45rem 1rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--navy);
  box-shadow: 0 10px 24px rgba(0, 83, 155, 0.16);
  animation: chip-float 4.5s ease-in-out infinite;
  z-index: 3;
}

.chip-1 { top: 6%; left: 4%; animation-delay: 0s; }
.chip-2 { top: 16%; right: -2%; animation-delay: 0.6s; }
.chip-3 { bottom: 12%; left: -4%; animation-delay: 1.2s; }
.chip-4 { bottom: 2%; right: 8%; animation-delay: 1.8s; }

@keyframes chip-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
}

@media (prefers-reduced-motion: reduce) {
  .orbit-ring, .orbit-core, .orbit-chip { animation: none; }
}

@media (max-width: 900px) {
  .orbit-showcase { width: 260px; height: 260px; }
  .orbit-core { width: 150px; height: 150px; }
  .orbit-chip { font-size: 0.68rem; padding: 0.35rem 0.75rem; }
}

.scroll-cue {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gray);
}

.scroll-cue-line {
  width: 1px;
  height: 32px;
  background: linear-gradient(to bottom, var(--gold), transparent);
  animation: scroll-cue-move 1.8s ease-in-out infinite;
}

@keyframes scroll-cue-move {
  0% { transform: scaleY(0.4); opacity: 0.3; }
  50% { transform: scaleY(1); opacity: 1; }
  100% { transform: scaleY(0.4); opacity: 0.3; }
}

/* ── Marquee ──────────────────────────────────────────────────────────────── */
.marquee-strip {
  background: var(--navy-dark);
  overflow: hidden;
  padding: 0.9rem 0;
  border-top: 1px solid rgba(201, 169, 97, 0.3);
  border-bottom: 1px solid rgba(201, 169, 97, 0.3);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 32s linear infinite;
}

.marquee-set {
  display: flex;
}

.marquee-item {
  color: rgba(255, 255, 255, 0.8);
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  white-space: nowrap;
  padding: 0 1.4rem;
  position: relative;
}

.marquee-item::after {
  content: '◆';
  color: var(--gold);
  margin-left: 1.4rem;
  font-size: 0.6rem;
}

@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.card-icon {
  width: 20px;
  height: 20px;
  margin-bottom: 1.2rem;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-dark));
  transform: rotate(45deg);
}

.card-text {
  color: var(--gray);
  margin-top: 0.5rem;
  line-height: 1.7;
}

/* ── Stats ────────────────────────────────────────────────────────────────── */
.stats-section {
  background: linear-gradient(160deg, var(--navy-dark), var(--navy));
  color: var(--white);
  overflow: hidden;
  position: relative;
}

.stats-bg {
  position: absolute;
  inset: -10% -10% -10% -10%;
  background-image: radial-gradient(rgba(201, 169, 97, 0.25) 1.5px, transparent 1.5px);
  background-size: 32px 32px;
  opacity: 0.5;
  pointer-events: none;
}

.stats-inner {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  text-align: center;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.stat-number {
  font-family: 'Montserrat', sans-serif;
  font-size: 2.6rem;
  font-weight: 900;
}

.stat-label {
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.95rem;
  font-weight: 600;
}

.stats-note {
  grid-column: 1 / -1;
  margin-top: 1rem;
  text-align: center;
  font-size: 0.78rem;
  color: rgba(255, 255, 255, 0.45);
  font-style: italic;
}

/* ── CTA ──────────────────────────────────────────────────────────────────── */
.cta-section {
  background-color: var(--gray-light);
  background-image: var(--diamonds-navy);
  background-size: 64px 64px;
}

.cta-inner {
  text-align: center;
  max-width: 700px;
}

.cta-inner h2 {
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  color: var(--navy);
}

.cta-inner p {
  color: var(--gray);
  font-size: 1.1rem;
  line-height: 1.7;
  margin-bottom: 2rem;
}

@media (prefers-reduced-motion: reduce) {
  .blob, .ticker-card, .scroll-cue-line, .marquee-track, .ticker-bar { animation: none; }
}

@media (max-width: 900px) {
  .hero-inner { flex-direction: column; text-align: center; padding: 3rem 1.5rem; }
  .hero h1 { font-size: 2.6rem; }
  .hero-buttons { justify-content: center; }
  .hero-sub { margin-left: auto; margin-right: auto; }
  .ticker-card { width: 100%; max-width: 340px; }
  .stats-inner { grid-template-columns: repeat(2, 1fr); }
  .scroll-cue { display: none; }
}
</style>
