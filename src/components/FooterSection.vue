<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="brand-row">
            <BrandMark :size="40" />
            <div>
              <p class="brand-name">Dunlap DECA</p>
              <p class="brand-sub">Dunlap High School Chapter</p>
            </div>
          </div>
          <p class="brand-desc">
            Preparing emerging leaders and entrepreneurs in marketing, finance,
            hospitality, and management through competitive events, real-world
            business experience, and community connection.
          </p>
        </div>

        <div class="footer-links">
          <h4>Pages</h4>
          <ul>
            <li><RouterLink to="/">Home</RouterLink></li>
            <li><RouterLink to="/about">About</RouterLink></li>
            <li><RouterLink to="/competitive-events">Competitive Events</RouterLink></li>
            <li><RouterLink to="/officers">Officers</RouterLink></li>
            <li><RouterLink to="/sponsors">Sponsors</RouterLink></li>
            <li><RouterLink to="/join">Join Us</RouterLink></li>
          </ul>
        </div>

        <div class="footer-contact">
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:dunlapdeca@gmail.com">dunlapdeca@gmail.com</a></li>
            <li><a href="https://www.deca.org" target="_blank" rel="noopener">National DECA (deca.org)</a></li>
            <li><a href="https://ildeca.org" target="_blank" rel="noopener">Illinois DECA</a></li>
          </ul>
          <p class="placeholder-note">Contact email is a placeholder. Confirm before publishing.</p>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© {{ new Date().getFullYear() }} Dunlap DECA. All rights reserved.</p>
        <p class="deca-note">Proud chartered chapter of <strong>DECA Inc.</strong></p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import BrandMark from './BrandMark.vue'
</script>

<style scoped>
.footer {
  background-color: var(--navy-dark);
  background-image: var(--diamonds-gold);
  background-size: 64px 64px;
  color: rgba(255, 255, 255, 0.85);
  padding: 4rem 0 2rem;
  margin-top: auto;
  position: relative;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--gold-dark), var(--gold-light), var(--gold-dark));
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 1rem;
}

.brand-name {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--white);
}

.brand-sub {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
}

.brand-desc {
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  max-width: 420px;
}

.footer-links h4,
.footer-contact h4 {
  color: var(--gold-light);
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.footer-links ul,
.footer-contact ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-links a,
.footer-contact a {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.95rem;
  transition: color 0.2s;
}

.footer-links a:hover,
.footer-contact a:hover {
  color: var(--white);
}

.placeholder-note {
  margin-top: 0.8rem;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding-top: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
}

.deca-note strong {
  color: var(--white);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}
</style>
