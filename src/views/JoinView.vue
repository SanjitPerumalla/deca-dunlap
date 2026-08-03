<template>
  <main>
    <section class="page-header">
      <div class="header-bg" data-parallax="0.1"></div>
      <div class="header-blob" data-parallax="0.05"></div>
      <div class="container">
        <span class="eyebrow reveal">Join Us</span>
        <h1 class="reveal">Become a member today!</h1>
        <p class="reveal">
          No business experience required, just curiosity. Here's what it
          takes to join Dunlap DECA.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container form-layout">
        <div class="steps reveal">
          <h2>How to Join</h2>
          <div class="divider" style="margin-left:0"></div>
          <ol>
            <li>
              <span class="step-num">1</span>
              <div>
                <h4>Come to a meeting</h4>
                <p>Meetings are held in Mrs. Woodard's room. Room number and meeting time to be announced.</p>
              </div>
            </li>
            <li>
              <span class="step-num">2</span>
              <div>
                <h4>Pick an event category</h4>
                <p>Officers will help you find a competitive event that matches your interests.</p>
              </div>
            </li>
            <li>
              <span class="step-num">3</span>
              <div>
                <h4>Pay chapter dues</h4>
                <p>Dues: TBD (covers DECA membership and conference registration).</p>
              </div>
            </li>
          </ol>
        </div>

        <div class="info-card reveal delay-2">
          <h2>Chapter Info</h2>
          <ul class="info-list">
            <li>
              <span class="info-label">Advisor</span>
              <span class="info-value">Mrs. Woodard</span>
            </li>
            <li>
              <span class="info-label">Meetings</span>
              <span class="info-value">Mrs. Woodard's room (room TBD)</span>
            </li>
            <li>
              <span class="info-label">Dues</span>
              <span class="info-value">TBD</span>
            </li>
            <li>
              <span class="info-label">Contact</span>
              <span class="info-value"><a href="mailto:dunlapdeca@gmail.com">dunlapdeca@gmail.com</a></span>
            </li>
          </ul>
          <div class="signup-box shimmer">
            <BrandMark :size="44" />
            <p>Interest form link placeholder</p>
            <span class="signup-note">Add a Google Form or sign-up link here once it's ready.</span>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useScrollReveal } from '@/composables/useScrollReveal'
import { useParallax } from '@/composables/useParallax'
import BrandMark from '@/components/BrandMark.vue'

useScrollReveal()
useParallax()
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
  background: radial-gradient(circle at 40% 40%, rgba(201, 169, 97, 0.25), transparent 60%);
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

.form-layout {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 4rem;
  align-items: start;
}

.steps h2 {
  color: var(--navy);
  margin-bottom: 0.5rem;
}

.steps ol {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.steps li {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.step-num {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-dark));
  color: var(--navy-dark);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.steps h4 {
  color: var(--text-dark);
  margin-bottom: 0.3rem;
}

.steps p {
  color: var(--gray);
  font-size: 0.95rem;
  line-height: 1.6;
}

.info-card {
  background-color: var(--gray-light);
  border-radius: 14px;
  padding: 2.5rem;
  border: 1px solid #e5e9f0;
}

.info-card h2 {
  color: var(--navy);
  margin-bottom: 1.5rem;
}

.info-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-list li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid #e5e9f0;
  font-size: 0.95rem;
}

.info-label {
  color: var(--gray);
  font-weight: 600;
}

.info-value {
  color: var(--text-dark);
  font-weight: 600;
  text-align: right;
}

.info-value a {
  color: var(--navy);
}

.signup-box {
  position: relative;
  background: linear-gradient(160deg, var(--navy-dark), var(--navy));
  border-radius: 12px;
  padding: 2rem 1.5rem;
  text-align: center;
  color: var(--white);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.signup-box p {
  font-weight: 700;
  margin-top: 0.5rem;
}

.signup-note {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
  font-style: italic;
}

@media (max-width: 900px) {
  .form-layout { grid-template-columns: 1fr; gap: 2.5rem; }
  .info-value { text-align: left; }
  .info-list li { flex-direction: column; gap: 0.2rem; }
}
</style>
