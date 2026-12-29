# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output), deployed to GitHub Pages via GitHub Actions. Confirmed by the owner.

## Users

Primary: recruiters, hiring managers and engineers screening candidates for AI/ML engineering internships and full-time roles. They arrive from a resume link, LinkedIn or a GitHub profile, usually with a short window (under two minutes) and a stack of other candidates. Their job: decide whether Saketh can build and measure real ML systems, and find proof fast (numbers, code, demos).

Secondary: engineers on an interview loop who click through to a specific project to judge depth before a conversation.

## Product Purpose

A personal portfolio for Saketh Kuppili, M.S. in Artificial Intelligence student at Northeastern University (Boston, expected May 2027). It turns a one-page resume into evidence a screener can see: what each system does, how it was measured, and what the measurement showed. Success is a screener leaving with a specific memory of one result and a reason to reach out or open the repo.

## Positioning

Saketh's projects share one habit a generic ML portfolio cannot claim: every one is measured against a baseline and the failure is traced to its cause. Storm interpolation traced error to RIFE's blend mask rather than motion; the sycophancy study showed keyword detection fails; ClearBill was scored against the same LLM with no tools; the tumor classifier flags its own uncertainty; the quantization pipeline found which layers tolerate INT8. The portfolio's claim is "builds ML systems and proves where they work and where they break."

## Operating Context

Read on laptops during screening and on phones from LinkedIn. Visitors jump between the site, GitHub repos and the PDF resume. Links out to GitHub must be one click from each project.

## Capabilities and Constraints

- Static site; no backend, no contact form requiring a server. Contact via mailto, LinkedIn, GitHub.
- Must load fast on mobile; large media (storm demo video/GIFs ~ multi-MB) must be optimized or lazy-loaded.
- Phone number must NOT appear on the public site (owner decision). Email, LinkedIn, GitHub are public.
- GPA 3.66 may be shown.
- Undecided: custom domain (default GitHub Pages URL until owner says otherwise); whether to host a downloadable resume PDF (owner supplied one; offer it).

## Brand Commitments

- Name: Saketh Kuppili.
- Owner's reference: "something like Apple (maybe)" — treated as a craft bar (precision, restraint, product-grade finish, confident large type), not a pinned visual world.
- Voice: plain, specific, numbers-first. No hype words ("passionate", "cutting-edge"), no invented claims.

## Evidence on Hand

From the resume (`/root/.claude/uploads/.../Saketh_Kuppili_Resume.pdf`, copied to `public/` if published):
- Education: Northeastern M.S. AI (GPA 3.66, Sep 2025 – exp. May 2027); GITAM University B.Tech CS (Aug 2021 – Jun 2025).
- Experience: ACS Technologies Ltd, SDE Intern (May–Jun 2024); IEEE Computer Society GITAM, Web Development Member & Joint Secretary (Aug 2022 – Jul 2024).
- Projects with real metrics and public repos (github.com/saketh-kuppili):
  1. Slow-Motion Storms — storm-top warming error 1.27 K → 0.21 K (−83%), 11/11 storms improved on unseen satellites. Assets: `demo.mp4`, demo GIFs, cooling-curve and blend-diagnostic figures.
  2. Measuring LLM Reliability Under Pushback — 8 strategies, 48 questions, 75% of flips from misconception questions, 0/17 capitulation phrases. Assets: flip-rate, strategy and confidence charts.
  3. ClearBill — 100% vs 21.9% accuracy on 32-question eval; retrieval 73.9% → 82.6%; 21 tests. Asset: `docs/screenshot.png`.
  4. Trustworthy Brain Tumor Classification — 98.83% accuracy, 0.04 ECE (from 93.70%); 5,712 train / 857 test scans. Assets: `latest_result.png`, sample MRI images.
  5. Layer-Aware Quantization for DistilBERT — ~2.8× memory reduction, within 3% accuracy; 24 tests.
- Skills list from resume.
- Absent: headshot, testimonials, employer logos, live demo URLs. Do not fabricate any of these.

## Product Principles

1. Proof before adjectives: every claim on the page is a number, a figure or a link the screener can check.
2. The work leads; the person frames it. Projects are the content, chrome recedes.
3. Two-minute path: name, focus and the strongest result are legible in the first viewport; the rest rewards depth.
4. Honest scope: show what was measured and on what data, including limits.

## Accessibility & Inclusion

WCAG 2.2 AA: readable contrast, keyboard navigation, honor `prefers-reduced-motion`, alt text for every figure describing what it shows.
