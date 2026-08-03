<template>
  <main>
    <section class="page-header">
      <div class="header-bg" data-parallax="0.1"></div>
      <div class="header-blob" data-parallax="0.05"></div>
      <div class="container">
        <span class="eyebrow reveal">Compete</span>
        <h1 class="reveal">Competitive Events</h1>
        <p class="reveal">
          DECA's competitive events let you test business skills in the areas
          you care about most, from marketing and finance to hospitality and
          entrepreneurship, on the path to ICDC.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title reveal">Event Clusters</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          Every DECA competitive event falls into one of these career clusters.
          Members pick the events that match their interests and career goals.
        </p>
        <div class="grid-3">
          <div
            v-for="(cluster, i) in clusters"
            :key="cluster.name"
            class="card cluster-card reveal"
            :class="`delay-${(i % 6) + 1}`"
            @mousemove="tilt"
            @mouseleave="resetTilt"
          >
            <div class="cluster-icon"></div>
            <h3>{{ cluster.name }}</h3>
            <p class="card-text">{{ cluster.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section alt-bg">
      <div class="container">
        <h2 class="section-title reveal">Event Formats</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          Within each cluster, events take different formats depending on how
          you like to compete.
        </p>
        <div class="grid-3">
          <div class="format-card reveal delay-1" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="format-tag">Roleplay</span>
            <h3>Individual Series</h3>
            <p class="card-text">
              A written exam plus a timed roleplay scenario in front of a
              judge, testing quick thinking and business knowledge.
            </p>
          </div>
          <div class="format-card reveal delay-2" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="format-tag">Team</span>
            <h3>Team Decision Making</h3>
            <p class="card-text">
              Partner with another member to solve a business case study
              together and present your solution to a judge.
            </p>
          </div>
          <div class="format-card reveal delay-3" @mousemove="tilt" @mouseleave="resetTilt">
            <span class="format-tag">Written</span>
            <h3>Business Operations Research</h3>
            <p class="card-text">
              Research and write a formal business, marketing, or growth plan
              over the course of the year, then present it at conference.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section pathway-section" data-scroll-pin>
      <div class="pathway-bg" data-parallax="0.05"></div>
      <div class="pathway-sticky">
        <div class="container">
          <h2 class="section-title reveal">The Path to ICDC</h2>
          <div class="divider"></div>
          <div class="pathway">
            <div class="pathway-progress-track">
              <div class="pathway-progress-fill"></div>
            </div>
            <div class="pathway-step reveal delay-1">
              <span class="pathway-num">1</span>
              <h4>Chapter Meetings</h4>
              <p>Pick your event and start practicing roleplay scenarios and test prep.</p>
            </div>
            <div class="pathway-line"></div>
            <div class="pathway-step reveal delay-2">
              <span class="pathway-num">2</span>
              <h4>District Conference</h4>
              <p>Compete regionally against other Illinois chapters to qualify for state.</p>
            </div>
            <div class="pathway-line"></div>
            <div class="pathway-step reveal delay-3">
              <span class="pathway-num">3</span>
              <h4>State Career Development Conference</h4>
              <p>Top competitors advance to Illinois DECA's state-level conference.</p>
            </div>
            <div class="pathway-line"></div>
            <div class="pathway-step reveal delay-4">
              <span class="pathway-num">4</span>
              <h4>ICDC</h4>
              <p>The International Career Development Conference, DECA's premier national event.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="text-align:center">
      <div class="container">
        <h2 class="reveal">Not sure which event fits you?</h2>
        <p class="reveal" style="color: var(--gray); margin: 1rem 0 2rem;">
          Officers can help you find the right event cluster and format at your first meeting.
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
import { useScrollProgress } from '@/composables/useScrollProgress'

useScrollReveal()
useParallax()
useScrollProgress()
const { tilt, resetTilt } = useCardTilt()

const clusters = [
  { name: 'Marketing', desc: 'Advertising, retail merchandising, sports & entertainment marketing, and marketing management.' },
  { name: 'Finance', desc: 'Accounting, financial services, banking, and personal financial literacy.' },
  { name: 'Hospitality & Tourism', desc: 'Hotel and lodging management, restaurant and food service, quick serve, and travel & tourism.' },
  { name: 'Business Management', desc: 'Human resources, operations, and business administration core concepts.' },
  { name: 'Entrepreneurship', desc: 'Innovation plans, startup planning, and independent business venture development.' },
  { name: 'Business Law & Admin', desc: 'Principles of business, business law, and administrative core knowledge.' },
]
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
  background: radial-gradient(circle at 70% 30%, rgba(201, 169, 97, 0.25), transparent 60%);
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

.cluster-icon {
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

.alt-bg {
  background-color: var(--gray-light);
  background-image: var(--diamonds-navy);
  background-size: 64px 64px;
}

.format-card {
  background-color: var(--white);
  border-radius: 14px;
  padding: 2rem;
  border: 1px solid #e5e9f0;
  box-shadow: 0 2px 10px rgba(0, 83, 155, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.format-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 34px rgba(0, 83, 155, 0.14);
}

.format-tag {
  display: inline-block;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-dark));
  color: var(--navy-dark);
  font-size: 0.72rem;
  font-weight: 800;
  padding: 0.25rem 0.7rem;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 0.9rem;
}

.pathway-section {
  --p: 0;
  position: relative;
  background: linear-gradient(160deg, var(--navy-dark), var(--navy));
  color: var(--white);
  overflow: visible; /* position:sticky below needs no clipping ancestor */
  padding: 0;
  min-height: 240vh;
}

.pathway-sticky {
  position: sticky;
  top: 70px;
  height: calc(100vh - 70px);
  display: flex;
  align-items: center;
  padding: 5rem 0;
}

.pathway-bg {
  position: absolute;
  inset: -10%;
  background-image: radial-gradient(rgba(201, 169, 97, 0.2) 1.5px, transparent 1.5px);
  background-size: 30px 30px;
  pointer-events: none;
}

.pathway-section .section-title { color: var(--white); }

.pathway {
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 2rem;
}

.pathway-progress-track {
  position: absolute;
  top: 22px;
  left: 44px;
  right: 44px;
  height: 2px;
  background: rgba(255, 255, 255, 0.15);
  z-index: 0;
}

.pathway-progress-fill {
  height: 100%;
  width: calc(var(--p) * 100%);
  background: linear-gradient(90deg, var(--gold-dark), var(--gold-light));
  transition: width 0.05s linear;
}

.pathway-step {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.pathway-num {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--gold-light), var(--gold-dark));
  color: var(--navy-dark);
  font-weight: 800;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pathway-step h4 {
  font-size: 1rem;
  margin-top: 0.2rem;
}

.pathway-step p {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
}

.pathway-line {
  flex-shrink: 0;
  width: 60px;
  height: 2px;
  margin-top: 22px;
}

@media (max-width: 900px) {
  /* Sticky pinning needs room to breathe; on small screens just let it scroll normally */
  .pathway-section { min-height: 0; }
  .pathway-sticky { position: static; height: auto; padding: 4rem 0; }
  .pathway { flex-direction: column; align-items: stretch; }
  .pathway-line { display: none; }
  .pathway-progress-track { display: none; }
}
</style>
