<template>
  <main>
    <section class="page-header">
      <div class="header-bg" data-parallax="0.1"></div>
      <div class="header-blob" data-parallax="0.05"></div>
      <div class="container">
        <span class="eyebrow reveal">Leadership</span>
        <h1 class="reveal">Officers</h1>
        <p class="reveal">
          Meet the students who run Dunlap DECA, from planning meetings to
          leading our delegation at conferences.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3">
          <div
            v-for="(officer, i) in officers"
            :key="officer.role"
            class="officer-card reveal"
            :class="`delay-${(i % 6) + 1}`"
            @mousemove="tilt"
            @mouseleave="resetTilt"
          >
            <div class="avatar">{{ officer.initials }}</div>
            <h3>{{ officer.name }}</h3>
            <span class="status" :class="officer.badgeClass">{{ officer.role }}</span>
            <p>{{ officer.desc }}</p>
          </div>
        </div>
        <p class="placeholder-note reveal">
          Officer names shown here are placeholders. Replace with the chapter's actual officer roster before publishing.
        </p>
      </div>
    </section>

    <section class="section cta-section" style="text-align:center">
      <div class="container">
        <h2 class="reveal">Interested in running for an officer position?</h2>
        <p class="reveal">
          Officer elections are held each spring. Talk to a current officer or
          the chapter advisor to learn how to run.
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

useScrollReveal()
useParallax()
const { tilt, resetTilt } = useCardTilt()

const officers = [
  { initials: 'NV', name: 'Nethraa Venkatesh', role: 'Co-President', badgeClass: 'lead', desc: 'Co-leads chapter meetings, sets the yearly agenda, and represents Dunlap DECA at district and state events.' },
  { initials: 'AS', name: 'Adwita Sharma', role: 'Co-President', badgeClass: 'lead', desc: 'Co-leads chapter meetings, sets the yearly agenda, and represents Dunlap DECA at district and state events.' },
  { initials: '[VP]', name: '[Vice President Name]', role: 'Vice President', badgeClass: 'lead', desc: 'Supports the presidents, coordinates competitive event prep, and steps in when needed.' },
  { initials: '[SN]', name: '[Secretary Name]', role: 'Secretary', badgeClass: 'lead', desc: 'Keeps meeting notes, tracks membership and attendance, and manages chapter communications.' },
  { initials: '[TN]', name: '[Treasurer Name]', role: 'Treasurer', badgeClass: 'lead', desc: 'Manages chapter dues, fundraising proceeds, and conference travel budgets.' },
  { initials: '[MN]', name: '[VP of Marketing Name]', role: 'VP of Marketing', badgeClass: 'lead', desc: 'Runs chapter social media, this website, and promotion for meetings and fundraisers.' },
  { initials: '[CN]', name: '[Community Service Chair Name]', role: 'Community Service Chair', badgeClass: 'lead', desc: 'Organizes chapter volunteer projects and community partnerships.' },
  { initials: 'MW', name: 'Mrs. Woodard', role: 'Faculty Advisor', badgeClass: 'advisor', desc: 'Mrs. Woodard oversees the chapter and coordinates with Dunlap High School administration.' },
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
  background: radial-gradient(circle at 30% 40%, rgba(201, 169, 97, 0.25), transparent 60%);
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

.officer-card {
  background-color: var(--white);
  border-radius: 14px;
  padding: 2rem;
  border: 1px solid #e5e9f0;
  box-shadow: 0 2px 10px rgba(0, 83, 155, 0.05);
  text-align: center;
  transition: transform 0.3s ease;
}

.officer-card:hover {
  transform: translateY(-5px);
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--navy), var(--navy-light));
  color: var(--white);
  font-weight: 800;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.25rem;
  border: 3px solid #e5e9f0;
}

.officer-card h3 {
  margin-bottom: 0.5rem;
  color: var(--text-dark);
  font-size: 1.05rem;
}

.status {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.25rem 0.8rem;
  border-radius: 20px;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.status.lead {
  background-color: rgba(201, 169, 97, 0.16);
  color: var(--gold-dark);
}

.status.advisor {
  background-color: rgba(0, 83, 155, 0.1);
  color: var(--navy);
}

.officer-card p {
  color: var(--gray);
  font-size: 0.95rem;
  line-height: 1.6;
}

.placeholder-note {
  text-align: center;
  font-size: 0.85rem;
  color: var(--gray);
  font-style: italic;
  margin-top: 2.5rem;
}

.cta-section {
  background-color: var(--navy);
  background-image: var(--diamonds-gold);
  background-size: 64px 64px;
  color: var(--white);
}

.cta-section h2 {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.cta-section p {
  color: rgba(255, 255, 255, 0.85);
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.7;
}
</style>
