<template>
  <main>
    <section class="page-header">
      <div class="header-bg" data-parallax="0.1"></div>
      <div class="header-blob" data-parallax="0.05"></div>
      <div class="container">
        <span class="eyebrow reveal">Community Support</span>
        <h1 class="reveal">Our Sponsors</h1>
        <p class="reveal">
          Local businesses help send Dunlap DECA members to district, state,
          and international conferences. Here's who's backing our chapter,
          and how your business can join them.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="section-title reveal">Sponsorship Tiers</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          Every tier helps cover competition fees, travel, and chapter materials.
        </p>
        <div class="grid-3">
          <div
            v-for="(tier, i) in tiers"
            :key="tier.name"
            class="tier-card reveal"
            :class="[`delay-${i + 1}`, { featured: tier.featured }]"
            @mousemove="tilt"
            @mouseleave="resetTilt"
          >
            <span v-if="tier.featured" class="featured-tag">Most Popular</span>
            <h3 :class="{ 'gold-text': tier.featured }">{{ tier.name }}</h3>
            <p class="tier-price">{{ tier.price }}</p>
            <ul class="tier-perks">
              <li v-for="perk in tier.perks" :key="perk">{{ perk }}</li>
            </ul>
          </div>
        </div>
        <p class="placeholder-note reveal">
          Sponsorship amounts are placeholders. Set real tier pricing before publishing.
        </p>
      </div>
    </section>

    <section class="section alt-bg">
      <div class="container">
        <h2 class="section-title reveal">Thank You to Our Sponsors</h2>
        <div class="divider"></div>
        <p class="section-subtitle reveal">
          Placeholder slots below. Swap in real sponsor names and logos as
          partnerships are confirmed.
        </p>
        <div class="grid-4 sponsor-grid">
          <div v-for="n in 8" :key="n" class="sponsor-slot reveal" :class="`delay-${(n % 4) + 1}`">
            <span>[Sponsor {{ n }}]</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section cta-section" style="text-align:center">
      <div class="container">
        <h2 class="reveal">Want to sponsor Dunlap DECA?</h2>
        <p class="reveal">
          Reach out to our chapter advisor or officers to learn about
          sponsorship packages and how your business will be recognized.
        </p>
        <a href="mailto:dunlapdeca@gmail.com" class="btn btn-gold reveal" v-magnetic>Contact Us</a>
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

const tiers = [
  { name: 'Community Partner', price: '$[XX]', perks: ['Name listed on this page', 'Shout-out at chapter meetings'] },
  { name: 'Gold Sponsor', price: '$[XXX]', perks: ['Everything in Community', 'Logo on this page', 'Mentioned in chapter social posts'], featured: true },
  { name: 'Platinum Sponsor', price: '$[XXXX]', perks: ['Everything in Gold', 'Logo on chapter apparel', 'Invitation to chapter events'] },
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
  background: radial-gradient(circle at 60% 30%, rgba(201, 169, 97, 0.25), transparent 60%);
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

.tier-card {
  background-color: var(--white);
  border-radius: 14px;
  padding: 2.25rem 2rem;
  border: 1px solid #e5e9f0;
  box-shadow: 0 2px 10px rgba(0, 83, 155, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
  position: relative;
}

.tier-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 34px rgba(0, 83, 155, 0.14);
}

.tier-card.featured {
  border: 2px solid var(--gold);
  box-shadow: 0 12px 30px rgba(201, 169, 97, 0.2);
}

.featured-tag {
  position: absolute;
  top: -13px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, var(--gold-light), var(--gold-dark));
  color: var(--navy-dark);
  font-size: 0.7rem;
  font-weight: 800;
  padding: 0.3rem 0.9rem;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.tier-card h3 {
  color: var(--navy);
  margin-bottom: 0.5rem;
}

.tier-price {
  font-family: 'Montserrat', sans-serif;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--text-dark);
  margin-bottom: 1.25rem;
}

.tier-perks {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  text-align: left;
}

.tier-perks li {
  color: var(--gray);
  font-size: 0.92rem;
  padding-left: 1.4rem;
  position: relative;
}

.tier-perks li::before {
  content: '◆';
  position: absolute;
  left: 0;
  color: var(--gold);
  font-size: 0.65rem;
  top: 0.35rem;
}

.alt-bg {
  background-color: var(--gray-light);
  background-image: var(--diamonds-navy);
  background-size: 64px 64px;
}

.sponsor-grid {
  gap: 1.25rem;
}

.sponsor-slot {
  aspect-ratio: 2 / 1;
  border: 2px dashed #c7d0de;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gray);
  font-size: 0.85rem;
  font-weight: 600;
  background: var(--white);
  transition: border-color 0.25s ease, color 0.25s ease;
}

.sponsor-slot:hover {
  border-color: var(--gold);
  color: var(--gold-dark);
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
