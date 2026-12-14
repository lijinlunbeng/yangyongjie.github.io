---
permalink: /
excerpt: "Ph.D. candidate in Computer Science at the University of Pittsburgh, working on wearable AI sensing."
author_profile: true
sitemap: false
redirect_from:
  - /about/
  - /about.html
---

<div class="home" markdown="0">

  <p class="home-lead">
    I’m Yongjie Yang, a Ph.D. candidate in Computer Science at the
    <a href="https://www.cs.pitt.edu/">University of Pittsburgh</a>,
    advised by <a href="https://shanggdlk.github.io/">Prof. Longfei Shangguan</a>
    and working closely with <a href="https://tachen-cs.github.io/">Dr. Tao Chen</a>.
    I expect to graduate in May 2027.
  </p>
  <p>
    I study how wearables interpret sound. I combine acoustic modeling and machine learning to recover heart sounds, track 3D hand motion and recognize events described in everyday language.
  </p>
  <p class="home-focus">Wearable sensing for health, interaction, and personalized assistance.</p>

  <aside class="job-banner">
    <span class="job-banner__label">On the job market</span>
    <p>I am seeking <strong>full-time</strong> research and engineering positions.</p>
    <p class="job-banner__hint">Please reach me at <a href="mailto:yoy28@pitt.edu">yoy28@pitt.edu</a>.</p>
  </aside>

  <nav class="home-links">
    <a href="{{ '/' | relative_url }}#prototypes">Research &amp; Prototypes</a>
    <a href="{{ '/files/resume.pdf' | relative_url }}">Download CV</a>
    <a href="https://scholar.google.com/citations?user=EPop_bEAAAAJ&amp;hl=en">Google Scholar</a>
    <a href="mailto:yoy28@pitt.edu">Email</a>
    <a href="https://www.linkedin.com/in/yongjie-yang-60b427183/">LinkedIn</a>
  </nav>

  {% include research-section.html %}

  <h2 id="publications">Publications</h2>
  <p class="pub-note">* co-first author</p>

  <article class="pub-card">
    <div class="pub-card__top">
      <span class="pub-venue">SenSys ’27</span>
      <span class="pub-chip pub-chip--new">Accepted</span>
    </div>
    <h3>The Informed Silence: Contextual Computing for Personalized Auditory Awareness</h3>
    <p class="pub-authors"><strong>Yongjie Yang</strong>*, Zhiwei Ren*, Zhenyu Wu, Xiaoran Fan, Jitian Zhang, Tao Chen, Longfei Shangguan</p>
    <p class="pub-meta">ACM SenSys 2027 · Accepted</p>
  </article>

  <article class="pub-card pub-card--featured">
    <div class="pub-card__top">
      <span class="pub-venue">UIST ’26</span>
      <span class="pub-chip pub-chip--new">New</span>
    </div>
    <h3>Be My Ears: Enabling Semantic Alerting for Earphone Wearers with Pheme</h3>
    <p class="pub-authors">Zhiwei Ren, <strong>Yongjie Yang</strong>, Longfei Shangguan</p>
    <p class="pub-meta">ACM UIST 2026, Detroit, USA, November 2026 · <a href="https://doi.org/10.1145/3830398.3830640" target="_blank" rel="noopener noreferrer">Paper</a></p>
  </article>

  <article class="pub-card pub-card--media">
    <button type="button" class="figure-zoom pub-thumb" data-full="{{ '/images/field/icassp-poster.jpg' | relative_url }}" aria-label="Enlarge the ICASSP poster photograph">
      <img src="{{ '/images/field/icassp-poster.jpg' | relative_url }}" alt="ICASSP poster for the ultrasonic in-ear earbud prototype" width="1600" height="1200" loading="lazy">
    </button>
    <div>
    <div class="pub-card__top">
      <span class="pub-venue">ICASSP ’26</span>
    </div>
    <h3>Ultrasonic In-Ear Detection for Earbuds</h3>
    <p class="pub-authors"><strong>Yongjie Yang</strong>, Thomas Rocznik, Nima Aghli, Ken Wojciechowski, Christoph Lang, Longfei Shangguan</p>
    <p class="pub-meta">IEEE ICASSP 2026, Barcelona, Spain, May 2026 · <a href="https://doi.org/10.1109/ICASSP55912.2026.11464707" target="_blank" rel="noopener noreferrer">Paper</a></p>
    </div>
  </article>

  <article class="pub-card">
    <div class="pub-card__top">
      <span class="pub-venue">SenSys ’25</span>
      <span class="pub-chip pub-chip--award">Best Paper Award Nominee</span>
    </div>
    <h3>LeakyFeeder: In-Air Gesture Control Through Leaky Acoustic Waves</h3>
    <p class="pub-authors"><strong>Yongjie Yang</strong>, Tao Chen, Zhenlin An, Shirui Cao, Xiaoran Fan, Longfei Shangguan</p>
    <p class="pub-meta">ACM SenSys 2025, Irvine, USA, May 2025 · <a href="https://doi.org/10.1145/3715014.3722054" target="_blank" rel="noopener noreferrer">Paper</a></p>
  </article>

  <article class="pub-card pub-card--media">
    <button type="button" class="figure-zoom pub-thumb" data-full="{{ '/images/field/mobicom-award.jpg' | relative_url }}" aria-label="Enlarge the MobiCom Best Paper Award photograph">
      <img src="{{ '/images/field/mobicom-award.jpg' | relative_url }}" alt="ACM MobiCom 2024 Best Paper Award plaque for Asclepius" width="1400" height="788" loading="lazy">
    </button>
    <div>
    <div class="pub-card__top">
      <span class="pub-venue">MobiCom ’24</span>
      <span class="pub-chip pub-chip--award">Best Paper Award</span>
    </div>
    <h3>Exploring the Feasibility of Remote Cardiac Auscultation Using Earphones</h3>
    <p class="pub-authors">Tao Chen, <strong>Yongjie Yang</strong>, Xiaoran Fan, Xiuzhen Guo, Jie Xiong, Longfei Shangguan</p>
    <p class="pub-meta">ACM MobiCom 2024, Washington, D.C., USA, October 2024 · <a href="https://doi.org/10.1145/3636534.3649366" target="_blank" rel="noopener noreferrer">Paper</a> · <a href="https://asclepius-system.github.io/" target="_blank" rel="noopener noreferrer">Hear samples and see the demo</a></p>
    </div>
  </article>

  <article class="pub-card">
    <div class="pub-card__top">
      <span class="pub-venue">MobiSys ’24</span>
    </div>
    <h3>Enabling Hands-Free Voice Assistant Activation on Earphones</h3>
    <p class="pub-authors">Tao Chen, <strong>Yongjie Yang</strong>, Chonghao Qiu, Xiaoran Fan, Xiuzhen Guo, Longfei Shangguan</p>
    <p class="pub-meta">ACM MobiSys 2024, Tokyo, Japan, June 2024 · <a href="https://doi.org/10.1145/3643832.3661890" target="_blank" rel="noopener noreferrer">Paper</a></p>
  </article>

  <article class="pub-card">
    <div class="pub-card__top">
      <span class="pub-venue">IEEE Pervasive</span>
    </div>
    <h3>Towards Next-Generation Human Computer Interface Based On Earables</h3>
    <p class="pub-authors"><strong>Yongjie Yang</strong>, Tao Chen, Longfei Shangguan</p>
    <p class="pub-meta">IEEE Pervasive Computing</p>
  </article>

  <article class="pub-card">
    <div class="pub-card__top">
      <span class="pub-venue">CHI ’24</span>
    </div>
    <h3>MAF: Exploring Mobile Acoustic Field for Hand-to-Face Gesture Interactions</h3>
    <p class="pub-authors"><strong>Yongjie Yang</strong>, Tao Chen, Yujing Huang, Xiuzhen Guo, Longfei Shangguan</p>
    <p class="pub-meta">ACM CHI 2024, Hawaiʻi, USA, May 2024 · <a href="https://doi.org/10.1145/3613904.3642437" target="_blank" rel="noopener noreferrer">Paper</a></p>
  </article>

  <div class="award-layout">
  <figure>
    <button type="button" class="figure-zoom" data-full="{{ '/images/field/mobicom-award.jpg' | relative_url }}" aria-label="Enlarge the MobiCom Best Paper Award photograph">
      <img src="{{ '/images/field/mobicom-award.jpg' | relative_url }}" alt="ACM MobiCom 2024 Best Paper Award plaque for remote cardiac auscultation with earphones" width="1400" height="788" loading="lazy">
    </button>
    <figcaption>Best Paper Award, ACM MobiCom 2024.</figcaption>
  </figure>
  <div>
  <h2 id="awards">Awards</h2>
  <ul class="award-list">
    <li>
      <span class="award-name">Best Paper Award</span>
      <span class="award-meta">ACM MobiCom, 2024 · Asclepius</span>
    </li>
    <li>
      <span class="award-name">CS50 Outstanding Research Fellowship</span>
      <span class="award-meta">University of Pittsburgh, 2026</span>
    </li>
    <li>
      <span class="award-name">Rising Star Award</span>
      <span class="award-meta">ACM MobiSys, 2025</span>
    </li>
    <li>
      <span class="award-name">Student Fellowship</span>
      <span class="award-meta">School of Computing and Information, University of Pittsburgh, 2025</span>
    </li>
    <li>
      <span class="award-name">Student Travel Grant</span>
      <span class="award-meta">ACM MobiSys, 2024</span>
    </li>
  </ul>
  </div>
  </div>

  <h2 id="news">News</h2>
  <ol class="news-list">
    <li>
      <time datetime="2026-09">09/2026</time>
      <p>I am on the <strong>job market</strong> and looking for full-time positions.</p>
    </li>
    <li>
      <time datetime="2026-08">08/2026</time>
      <p><strong>Be My Ears (Pheme)</strong> is accepted by <strong>UIST 2026</strong>.</p>
    </li>
    <li>
      <time datetime="2026-01">01/2026</time>
      <p><strong>Ultrasonic In-Ear Detection for Earbuds</strong> is accepted by <strong>ICASSP 2026</strong>.</p>
    </li>
  </ol>
  <details class="news-earlier">
    <summary>Earlier news</summary>
    <ol class="news-list">
      <li>
        <time datetime="2025-06">06/2025</time>
        <p>Interned at <strong>Bosch</strong> in Sunnyvale, CA, as a Sensing Hardware Research Engineer Intern.</p>
      </li>
      <li>
        <time datetime="2025-06">06/2025</time>
        <p>Attended the 40th <strong>Sensors Converge Expo</strong> in Santa Clara.</p>
      </li>
      <li>
        <time datetime="2025-05">05/2025</time>
        <p>Selected as a <strong>MobiSys 2025 Rising Star</strong>.</p>
      </li>
      <li>
        <time datetime="2025-05">05/2025</time>
        <p><strong>LeakyFeeder</strong> is accepted by <strong>SenSys 2025</strong> (Best Paper Award Nominee).</p>
      </li>
      <li>
        <time datetime="2025-01">01/2025</time>
        <p>Our group visited Senegal, focusing on low-power, low-cost devices for underserved communities.</p>
      </li>
      <li>
        <time datetime="2024-11">11/2024</time>
        <p><strong>Asclepius</strong> won the <strong>Best Paper Award</strong> at MobiCom 2024.</p>
      </li>
      <li>
        <time datetime="2024-11">11/2024</time>
        <p>Vision paper “Towards Next-Generation Human Computer Interface Based On Earables” accepted by <strong>IEEE Pervasive Computing</strong>.</p>
      </li>
      <li>
        <time datetime="2024-03">03/2024</time>
        <p><strong>EarVoice</strong> is accepted by <strong>MobiSys 2024</strong>.</p>
      </li>
      <li>
        <time datetime="2024-01">01/2024</time>
        <p><strong>MAF</strong> is accepted by <strong>CHI 2024</strong>.</p>
      </li>
      <li>
        <time datetime="2023-11">11/2023</time>
        <p><strong>Asclepius</strong> is accepted by <strong>MobiCom 2024</strong>.</p>
      </li>
      <li>
        <time datetime="2022-10">10/2022</time>
        <p>Two posters are accepted by <strong>SenSys 2022</strong>.</p>
      </li>
    </ol>
  </details>

</div>
