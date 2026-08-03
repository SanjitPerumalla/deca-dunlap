<template>
  <main>
    <section class="page-header">
      <div class="header-bg" data-parallax="0.1"></div>
      <div class="header-blob" data-parallax="0.05"></div>
      <div class="container">
        <span class="eyebrow reveal">About Us</span>
        <h1 class="reveal">What is DECA?</h1>
        <p class="reveal">
          DECA prepares emerging leaders and entrepreneurs in marketing, finance,
          hospitality, and management, and Dunlap High School is proud to be a
          chartered chapter.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div class="reveal">
          <h2>The National Organization</h2>
          <div class="divider" style="margin-left:0"></div>
          <p>
            DECA Inc. is an international nonprofit student organization with a
            network of high school and college chapters. It's a co-curricular
            program that connects classroom instruction in marketing, finance,
            hospitality, and management to real-world business practice through
            competitive events, leadership conferences, and community projects.
          </p>
          <p style="margin-top: 1rem">
            Members compete in dozens of business-focused competitive events,
            from roleplay scenarios and case studies to written business and
            marketing plans, with a path from district and state conferences
            all the way to the International Career Development Conference (ICDC).
          </p>
        </div>
        <div class="stat-cards reveal delay-2">
          <div class="stat-card" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="stat-num"><AnimatedCounter :target="275000" suffix="+" /></span>
            <span class="stat-label">DECA members worldwide</span>
          </div>
          <div class="stat-card" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="stat-num"><AnimatedCounter :target="3800" suffix="+" /></span>
            <span class="stat-label">chartered high school chapters</span>
          </div>
          <div class="stat-card" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="stat-num"><AnimatedCounter :target="20" suffix="+" /></span>
            <span class="stat-label">competitive business events</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section alt-bg">
      <div class="container">
        <h2 class="section-title reveal">Our Chapter</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          Dunlap DECA gives students at Dunlap High School a home for business
          competition, professional development, and leadership, taught by our
          chapter advisor and led by student officers.
        </p>
        <div class="grid-3">
          <div class="card reveal delay-1" @mousemove="tilt" @mouseleave="resetTilt">
            <h3>Our Mission</h3>
            <p class="card-text">
              To prepare Dunlap students for careers in marketing, finance,
              hospitality, and management through competition, community
              engagement, and hands-on leadership experience.
            </p>
          </div>
          <div class="card reveal delay-2" @mousemove="tilt" @mouseleave="resetTilt">
            <h3>What We Do</h3>
            <p class="card-text">
              Weekly chapter meetings, competitive event prep, guest speakers
              from local businesses, and trips to district and state career
              development conferences.
            </p>
          </div>
          <div class="card reveal delay-3" @mousemove="tilt" @mouseleave="resetTilt">
            <h3>Who Can Join</h3>
            <p class="card-text">
              Any Dunlap High School student interested in business, marketing,
              finance, or entrepreneurship, no prior DECA or business class
              experience required.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="text-align:center">
      <div class="container">
        <h2 class="reveal">Want to see what Dunlap DECA is about?</h2>
        <p class="reveal" style="color: var(--gray); margin: 1rem 0 2rem;">
          Come to a meeting, meet the officers, and find your event category.
        </p>
        <RouterLink to="/join" class="btn btn-gold reveal" v-magnetic>Join Dunlap DECA</RouterLink>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useCardTilt } from '@/composables/useCardTilt'
import { useParallax } from '@/composables/useParallax'
import AnimatedCounter from '@/components/AnimatedCounter.vue'

useScrollReveal()
useParallax()
const { tilt, resetTilt } = useCardTilt()
</script>

<style scoped>
.page-header {
  position: relative;
  background-color: var(--navy);
  background-image: var(--diamonds-gold);
  background-size: 64px 64px;
  color: var(--white);
  padding: 5rem 0 4rem;
  text-align: center;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  inset: -20% -10%;
  background: radial-gradient(circle at 30% 20%, rgba(201, 169, 97, 0.25), transparent 60%);
  pointer-events: none;
}

.page-header h1 {
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.page-header p {
  position: relative;
  max-width: 640px;
  margin: 0 auto;
  color: rgba(255, 255, 255, 0.85);
  font-size: 1.1rem;
  line-height: 1.7;
}

.two-col {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 4rem;
  align-items: center;
}

.two-col p {
  color: var(--gray);
  line-height: 1.8;
}

.stat-cards {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.stat-card {
  background: linear-gradient(135deg, var(--navy), var(--navy-light));
  color: var(--white);
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  text-align: center;
}

.stat-num {
  font-size: 1.8rem;
  font-weight: 800;
  font-family: 'Montserrat', sans-serif;
  color: var(--gold-light);
}

.stat-label {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
}

.alt-bg {
  background-color: var(--gray-light);
  background-image: var(--diamonds-navy);
  background-size: 64px 64px;
}

.card-text {
  color: var(--gray);
  margin-top: 0.5rem;
  line-height: 1.7;
}

@media (max-width: 900px) {
  .two-col { grid-template-columns: 1fr; gap: 2rem; }
}
</style>
