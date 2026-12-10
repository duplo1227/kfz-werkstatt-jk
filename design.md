<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kfz-Werkstatt Janusz Kotlowski – Ihre Kfz-Werkstatt in Hamburg-Billbrook</title>
  <meta name="description" content="Inspektion, Reparatur und Wartung für alle Marken in Hamburg-Billbrook – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-white: #ffffff;
      --bg-pale: #f7f9fa;
      --bg-stone: #e9e5de;
      --bg-hero: #211f1e;
      --bg-faq: #201e1d;
      --bg-call: #252322;
      --bg-footer: #211f1e;

      --ink-dark: #211f1e;
      --ink-light: #f8f7f5;
      --ink-faq: #f7f5f4;
      --ink-white: #ffffff;

      --muted-body: #6e6c68;
      --muted-review: #7d7a75;
      --muted-footer: #8d8983;
      --muted-trust: #8f8b84;
      --muted-faq: #96918b;
      --muted-call: #9a948e;

      --rule-header: #e4e4e4;
      --rule-benefit: #e5e5e2;
      --rule-step: #e5e5e5;
      --rule-review: #e6e3dc;
      --rule-field: #e5e3df;
      --rule-faq: #4a4543;
      --rule-footer: #3b3835;

      --btn-dark: #232120;
      --btn-dark-hover: #3b3835;
      --accent: #e8622a;
      --accent-step: #e3672d;
      --accent-check: #e7652a;
      --accent-initial: #e9662d;

      --gutter: 32px;
      --max-w: 1376px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      -webkit-text-size-adjust: 100%;
    }

    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 16px;
      line-height: 23px;
      color: var(--ink-dark);
      background-color: var(--bg-white);
      -webkit-font-smoothing: antialiased;
    }

    img {
      display: block;
      max-width: 100%;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button, input, textarea {
      font-family: inherit;
    }

    .container {
      width: 100%;
      max-width: calc(var(--max-w) + var(--gutter) * 2);
      margin: 0 auto;
      padding-left: var(--gutter);
      padding-right: var(--gutter);
    }

    .section-title {
      margin: 0 0 44px;
      font-size: 40px;
      line-height: 46px;
      font-weight: 700;
      letter-spacing: -1px;
      text-align: center;
      color: var(--ink-dark);
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 48px;
      padding: 12px 20px;
      font-size: 16px;
      line-height: 23px;
      font-weight: 400;
      border-radius: 4px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease, transform 100ms ease;
      white-space: nowrap;
    }

    .btn:active {
      transform: translateY(1px);
    }

    .btn-dark {
      background-color: var(--btn-dark);
      color: var(--ink-white);
    }

    .btn-dark:hover {
      background-color: var(--btn-dark-hover);
    }

    .btn-white {
      background-color: var(--ink-white);
      color: #222222;
    }

    .btn-white:hover {
      background-color: #f8f7f5;
    }

    .btn-outline-white {
      background-color: transparent;
      color: var(--ink-white);
      border-color: var(--ink-white);
    }

    .btn-outline-white:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    .btn-full {
      width: 100%;
    }

    /* 1. HEADER */
    .site-header {
      background-color: var(--bg-white);
      border-bottom: 1px solid var(--rule-header);
    }

    .header-inner {
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 40px;
    }

    .header-brand-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-name {
      font-family: Georgia, "Times New Roman", serif;
      font-size: 16px;
      line-height: 18px;
      font-weight: 700;
      color: var(--ink-dark);
      display: flex;
      flex-direction: column;
    }

    .header-phone {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      line-height: 23px;
      font-weight: 400;
      color: var(--ink-dark);
      padding: 8px 4px;
      min-height: 44px;
      margin-left: 10px;
    }

    .header-phone svg {
      width: 18px;
      height: 18px;
      color: var(--accent);
      flex-shrink: 0;
    }

    .header-nav {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .header-nav a {
      position: relative;
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-size: 14px;
      line-height: 20px;
      font-weight: 400;
      color: var(--ink-dark);
    }

    .header-nav a::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: 8px;
      width: 100%;
      height: 1px;
      background-color: var(--ink-dark);
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 180ms ease;
    }

    .header-nav a:hover::after,
    .header-nav a:focus-visible::after {
      transform: scaleX(1);
    }

    .header-cta {
      padding: 12px 20px;
    }

    /* 2. HERO */
    .hero {
      position: relative;
      background-color: var(--bg-hero);
      overflow: hidden;
      padding-top: 112px;
      padding-bottom: 84px;
    }

    .hero-bg-wrap {
      position: absolute;
      inset: 0;
      background-color: #4a4845;
      overflow: hidden;
      pointer-events: none;
    }

    .hero-bg-img {
      width: 100%;
      height: 115%;
      object-fit: cover;
      object-position: center;
      filter: brightness(0.42);
      transform: scale(1.04);
      will-change: transform;
      transition: transform 1200ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .hero.is-loaded .hero-bg-img {
      transform: scale(1);
    }

    .hero-block {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 780px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 48px;
      align-items: start;
    }

    .hero-title {
      margin: 0;
      font-family: "Barlow Condensed", Arial, sans-serif;
      font-size: 76px;
      line-height: 75px;
      font-weight: 700;
      letter-spacing: -2px;
      text-transform: uppercase;
      color: var(--ink-light);
    }

    .hero-line-mask {
      display: block;
      overflow: hidden;
    }

    .hero-line {
      display: block;
      transform: translateY(36%);
      opacity: 0;
      transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease;
    }

    .hero.is-loaded .hero-line {
      transform: translateY(0);
      opacity: 1;
    }

    .hero.is-loaded .hero-line-mask:nth-child(1) .hero-line { transition-delay: 150ms; }
    .hero.is-loaded .hero-line-mask:nth-child(2) .hero-line { transition-delay: 240ms; }
    .hero.is-loaded .hero-line-mask:nth-child(3) .hero-line { transition-delay: 330ms; }
    .hero.is-loaded .hero-line-mask:nth-child(4) .hero-line { transition-delay: 420ms; }

    .hero-fade {
      opacity: 0;
      transition: opacity 400ms ease 600ms;
    }

    .hero.is-loaded .hero-fade {
      opacity: 1;
    }

    .hero-subline {
      margin: 22px 0 0;
      max-width: 450px;
      font-size: 20px;
      line-height: 28px;
      font-weight: 400;
      color: var(--ink-light);
    }

    .hero-actions {
      margin-top: 30px;
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .hero-trust {
      margin: 28px 0 0;
      font-size: 14px;
      line-height: 20px;
      color: var(--muted-trust);
    }

    /* Hero Appointment Card */
    .hero-card {
      background-color: var(--bg-white);
      border-radius: 6px;
      padding: 24px 22px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
      color: var(--ink-dark);
      transform: translateY(16px);
      opacity: 0;
      transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 450ms, opacity 700ms ease 450ms;
    }

    .hero.is-loaded .hero-card {
      transform: translateY(0);
      opacity: 1;
    }

    .hero-card-label {
      margin: 0;
      font-size: 13px;
      line-height: 18px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    .hero-card-text {
      margin: 14px 0 0;
      font-size: 13px;
      line-height: 18px;
      color: var(--ink-dark);
    }

    .hero-card-phone {
      display: inline-block;
      margin: 18px 0 0;
      font-size: 28px;
      line-height: 34px;
      font-weight: 700;
      color: var(--ink-dark);
      transition: color 150ms ease;
    }

    .hero-card-phone:hover {
      color: var(--accent);
    }

    .hero-card-list {
      list-style: none;
      margin: 18px 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .hero-card-list li {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      line-height: 18px;
      color: var(--ink-dark);
    }

    .hero-card-list svg {
      width: 22px;
      height: 22px;
      color: var(--accent-check);
      flex-shrink: 0;
    }

    .hero-card-btn {
      margin-top: 20px;
    }

    /* 3. LEISTUNGEN */
    .section-services {
      background-color: var(--bg-pale);
      padding-top: 88px;
      padding-bottom: 92px;
    }

    .services-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .service-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 20px 16px;
    }

    .service-icon {
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--ink-dark);
    }

    .service-icon svg {
      width: 34px;
      height: 34px;
    }

    .service-title {
      margin: 12px 0 0;
      font-size: 13px;
      line-height: 18px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    /* 4. WARUM WIR */
    .section-benefits {
      background-color: var(--bg-white);
      padding-top: 88px;
      padding-bottom: 72px;
    }

    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 36px;
    }

    .benefit-item {
      position: relative;
      padding-right: 18px;
    }

    .benefit-item:not(:last-child)::after {
      content: "";
      position: absolute;
      top: 0;
      right: -18px;
      bottom: 0;
      width: 1px;
      background-color: var(--rule-benefit);
    }

    .benefit-icon {
      width: 26px;
      height: 26px;
      color: var(--accent);
    }

    .benefit-title {
      margin: 14px 0 0;
      font-size: 16px;
      line-height: 22px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    .benefit-desc {
      margin: 8px 0 0;
      font-size: 16px;
      line-height: 23px;
      color: var(--muted-body);
    }

    /* 5. SO LÄUFT'S AB */
    .section-steps {
      background-color: var(--bg-stone);
      padding-top: 96px;
      padding-bottom: 88px;
    }

    .steps-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }

    .step-item {
      position: relative;
      padding-right: 16px;
    }

    .step-item:not(:last-child)::after {
      content: "";
      position: absolute;
      top: 0;
      right: -16px;
      bottom: 0;
      width: 1px;
      background-color: var(--rule-step);
    }

    .step-badge {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background-color: var(--accent-step);
      color: var(--ink-white);
      font-size: 12px;
      line-height: 16px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transform: scale(0);
      transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .steps-grid.is-visible .step-badge {
      transform: scale(1);
    }

    .steps-grid.is-visible .step-item:nth-child(2) .step-badge { transition-delay: 120ms; }
    .steps-grid.is-visible .step-item:nth-child(3) .step-badge { transition-delay: 240ms; }

    .step-title {
      margin: 14px 0 0;
      font-size: 28px;
      line-height: 34px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    .step-desc {
      margin: 10px 0 0;
      font-size: 16px;
      line-height: 23px;
      color: var(--muted-body);
    }

    /* 6. BEWERTUNGEN */
    .section-reviews {
      background-color: var(--bg-white);
      padding-top: 88px;
      padding-bottom: 84px;
    }

    .reviews-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .review-card {
      border: 1px solid var(--rule-review);
      border-radius: 8px;
      padding: 24px 22px 20px;
      min-height: 224px;
      background-color: var(--bg-white);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
      display: flex;
      flex-direction: column;
      transform: translateY(12px);
      opacity: 0;
      transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease;
    }

    .reviews-grid.is-visible .review-card {
      transform: translateY(0);
      opacity: 1;
    }

    .reviews-grid.is-visible .review-card:nth-child(2) { transition-delay: 70ms; }
    .reviews-grid.is-visible .review-card:nth-child(3) { transition-delay: 140ms; }

    .review-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .review-author {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .review-avatar {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      object-fit: cover;
      flex-shrink: 0;
    }

    .review-name {
      font-size: 13px;
      line-height: 18px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    .review-source {
      font-size: 13px;
      line-height: 18px;
      color: var(--muted-body);
    }

    .review-stars {
      display: inline-flex;
      gap: 2px;
      color: var(--ink-dark);
      flex-shrink: 0;
    }

    .review-stars svg {
      width: 14px;
      height: 14px;
    }

    .review-title {
      margin: 16px 0 0;
      font-size: 20px;
      line-height: 26px;
      font-weight: 700;
      color: var(--ink-dark);
    }

    .review-excerpt {
      margin: 10px 0 0;
      font-size: 12.5px;
      line-height: 19px;
      color: var(--muted-review);
      flex: 1;
    }

    .review-initial {
      margin-top: 20px;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background-color: var(--accent-initial);
      color: var(--ink-white);
      font-size: 12px;
      line-height: 16px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .reviews-link-wrap {
      margin-top: 38px;
      text-align: center;
    }

    .reviews-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-size: 16px;
      line-height: 23px;
      color: var(--ink-dark);
      border-bottom: 1px solid transparent;
      transition: border-color 180ms ease;
    }

    .reviews-link:hover {
      border-bottom-color: var(--ink-dark);
    }

    /* 7. FAQ */
    .section-faq {
      position: relative;
      background-color: var(--bg-faq);
      padding-top: 88px;
      padding-bottom: 84px;
      overflow: hidden;
    }

    .faq-bg-wrap {
      position: absolute;
      inset: 0;
      background-color: #3b3835;
      pointer-events: none;
    }

    .faq-bg-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.4);
    }

    .faq-grid {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 72px;
      align-items: start;
    }

    .faq-heading {
      margin: 0;
      max-width: 300px;
      font-size: 40px;
      line-height: 46px;
      font-weight: 700;
      letter-spacing: -1px;
      color: var(--ink-faq);
    }

    .faq-list {
      display: flex;
      flex-direction: column;
    }

    .faq-item {
      border-bottom: 1px solid var(--rule-faq);
    }

    .faq-item:last-child {
      border-bottom: none;
    }

    .faq-trigger {
      width: 100%;
      background: none;
      border: none;
      padding: 15px 0;
      min-height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      text-align: left;
      font-size: 22px;
      line-height: 29px;
      font-weight: 700;
      color: var(--ink-faq);
      cursor: pointer;
    }

    .faq-plus {
      flex-shrink: 0;
      font-size: 24px;
      line-height: 1;
      font-weight: 400;
      transition: transform 200ms ease;
    }

    .faq-item.is-open .faq-plus {
      transform: rotate(45deg);
    }

    .faq-panel {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 250ms ease;
    }

    .faq-item.is-open .faq-panel {
      grid-template-rows: 1fr;
    }

    .faq-panel-inner {
      overflow: hidden;
    }

    .faq-answer {
      margin: 0 0 18px;
      font-size: 14px;
      line-height: 21px;
      color: var(--muted-faq);
    }

    /* 8. ANFAHRT */
    .section-location {
      background-color: var(--bg-white);
      padding-top: 88px;
      padding-bottom: 92px;
    }

    .location-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      min-height: 410px;
      align-items: start;
    }

    .location-info {
      font-size: 13px;
      line-height: 21px;
      color: var(--ink-dark);
    }

    .location-address {
      margin: 0;
      font-weight: 700;
    }

    .location-subheading {
      margin: 8px 0 0;
      font-weight: 700;
    }

    .hours-table {
      width: 100%;
      max-width: 320px;
      margin-top: 6px;
      border-collapse: collapse;
    }

    .hours-table td {
      padding: 3px 0;
      font-size: 13px;
      line-height: 18px;
    }

    .hours-table td:last-child {
      text-align: right;
    }

    .directions-heading {
      margin: 28px 0 0;
      font-weight: 700;
    }

    .directions-text {
      margin: 8px 0 0;
      max-width: 460px;
      font-size: 13px;
      line-height: 19px;
      color: var(--ink-dark);
    }

    .location-btn {
      margin-top: 28px;
    }

    .map-frame {
      width: 100%;
      height: 412px;
      border-radius: 4px;
      overflow: hidden;
      background-color: #f2f2ef;
      position: relative;
    }

    .map-svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .map-pin-group {
      transform: translateY(-8px);
      opacity: 0;
      transition: transform 400ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease;
    }

    .map-frame.is-visible .map-pin-group {
      transform: translateY(0);
      opacity: 1;
    }

    /* 9. CALL BAND */
    .section-call {
      position: relative;
      background-color: var(--bg-call);
      padding-top: 96px;
      padding-bottom: 88px;
      overflow: hidden;
    }

    .call-bg-wrap {
      position: absolute;
      inset: 0;
      background-color: #4b4946;
      pointer-events: none;
    }

    .call-bg-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.42);
    }

    .call-inner {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 64px;
    }

    .call-left {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .call-icon {
      width: 38px;
      height: 38px;
      color: var(--accent);
      flex-shrink: 0;
    }

    .call-heading {
      margin: 0;
      font-size: 48px;
      line-height: 53px;
      font-weight: 700;
      letter-spacing: -1px;
      color: var(--ink-white);
    }

    .call-right {
      display: flex;
      flex-direction: column;
    }

    .call-number {
      font-size: 28px;
      line-height: 34px;
      font-weight: 700;
      color: var(--ink-white);
      transition: color 150ms ease;
    }

    .call-number:hover {
      color: var(--accent);
    }

    .call-hours {
      margin: 12px 0 0;
      font-size: 20px;
      line-height: 27px;
      color: var(--muted-call);
    }

    /* 10. CONTACT */
    .section-contact {
      background-color: var(--bg-white);
      padding-top: 96px;
      padding-bottom: 96px;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 48px;
      align-items: start;
    }

    .contact-heading {
      margin: 0;
      font-size: 40px;
      line-height: 46px;
      font-weight: 700;
      letter-spacing: -1px;
      color: var(--ink-dark);
      text-align: left;
    }

    .contact-intro {
      margin: 16px 0 0;
      max-width: 380px;
      font-size: 16px;
      line-height: 23px;
      color: var(--ink-dark);
    }

    .contact-intro a {
      font-weight: 700;
      white-space: nowrap;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .form-input,
    .form-textarea {
      width: 100%;
      padding: 12px 16px;
      font-size: 22px;
      line-height: 29px;
      color: var(--ink-dark);
      background-color: var(--bg-white);
      border: 1px solid var(--rule-field);
      border-radius: 4px;
      outline: none;
      transition: border-color 150ms ease;
    }

    .form-input {
      min-height: 56px;
    }

    .form-textarea {
      min-height: 120px;
      resize: vertical;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: var(--ink-dark);
      opacity: 0.72;
    }

    .form-input:focus,
    .form-textarea:focus {
      border-color: var(--accent);
    }

    .form-consent {
      margin-top: 4px;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      font-size: 12.5px;
      line-height: 18px;
      color: var(--ink-dark);
    }

    .form-consent input[type="checkbox"] {
      width: 16px;
      height: 16px;
      margin: 2px 0 0;
      flex-shrink: 0;
      accent-color: var(--accent);
      cursor: pointer;
    }

    .form-submit {
      margin-top: 8px;
    }

    .form-status {
      margin: 8px 0 0;
      font-size: 14px;
      line-height: 20px;
      color: #1f6b3a;
      display: none;
    }

    .form-status.is-visible {
      display: block;
    }

    /* 11. FOOTER */
    .site-footer {
      background-color: var(--bg-footer);
      color: var(--ink-light);
      padding-top: 32px;
      padding-bottom: 32px;
      font-size: 13px;
      line-height: 18px;
    }

    .footer-top {
      display: grid;
      grid-template-columns: 1fr 1.3fr auto;
      gap: 32px;
      align-items: start;
    }

    .footer-brand {
      font-family: Georgia, "Times New Roman", serif;
      font-weight: 700;
      font-size: 16px;
      line-height: 20px;
    }

    .footer-phone {
      display: inline-block;
      margin-top: 12px;
      font-weight: 700;
    }

    .footer-hours {
      text-align: right;
    }

    .footer-bottom {
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid var(--rule-footer);
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 20px;
      font-size: 12px;
      line-height: 17px;
      color: var(--muted-footer);
    }

    .footer-bottom a:hover {
      color: var(--ink-light);
    }

    /* MOBILE STICKY BAR */
    .mobile-bar {
      display: none;
    }

    /* RESPONSIVE <= 1024px */
    @media (max-width: 1024px) {
      .hero-block {
        max-width: 84%;
        gap: 32px;
      }

      .hero-title {
        font-size: 58px;
        line-height: 58px;
      }

      .benefits-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .benefit-item:nth-child(2)::after {
        display: none;
      }

      .steps-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .step-item:nth-child(2)::after {
        display: none;
      }

      .call-inner {
        flex-direction: column;
        align-items: flex-start;
        gap: 28px;
      }

      .contact-grid {
        grid-template-columns: 1fr;
        gap: 32px;
      }
    }

    /* RESPONSIVE <= 700px */
    @media (max-width: 700px) {
      :root {
        --gutter: 20px;
      }

      body {
        padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px));
      }

      .header-inner {
        flex-wrap: wrap;
        padding-top: 12px;
        padding-bottom: 12px;
        gap: 10px 16px;
      }

      .header-brand-group {
        width: 100%;
        justify-content: space-between;
      }

      .header-phone {
        margin-left: 0;
        font-size: 14px;
      }

      .header-nav {
        width: 100%;
        justify-content: space-between;
        gap: 10px;
        overflow-x: auto;
      }

      .header-nav a {
        font-size: 12px;
        min-height: 36px;
      }

      .header-cta {
        display: none;
      }

      .section-title,
      .faq-heading,
      .contact-heading {
        font-size: 32px;
        line-height: 38px;
      }

      .hero {
        padding-top: 64px;
        padding-bottom: 56px;
      }

      .hero-block {
        max-width: 100%;
        grid-template-columns: 1fr;
        gap: 28px;
      }

      .hero-title {
        font-size: 46px;
        line-height: 47px;
        letter-spacing: -1px;
      }

      .services-grid,
      .benefits-grid,
      .steps-grid,
      .reviews-grid,
      .faq-grid,
      .location-grid,
      .footer-top {
        grid-template-columns: 1fr;
      }

      .benefit-item::after,
      .step-item::after {
        display: none;
      }

      .faq-grid {
        gap: 32px;
      }

      .map-frame {
        height: 280px;
      }

      .call-heading {
        font-size: 34px;
        line-height: 39px;
      }

      .footer-hours {
        text-align: left;
      }

      .footer-bottom {
        justify-content: flex-start;
      }

      .mobile-bar {
        display: grid;
        grid-template-columns: 1fr 1fr;
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 100;
        background-color: var(--btn-dark);
        padding-bottom: env(safe-area-inset-bottom, 0px);
        box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.18);
      }

      .mobile-bar a {
        height: 64px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        font-weight: 700;
      }

      .mobile-bar-call {
        background-color: var(--btn-dark);
        color: var(--accent);
      }

      .mobile-bar-book {
        background-color: var(--ink-white);
        color: var(--btn-dark);
      }
    }

    /* REDUCED MOTION */
    @media (prefers-reduced-motion: reduce) {
      html {
        scroll-behavior: auto;
      }

      .hero-bg-img,
      .hero-line,
      .hero-fade,
      .hero-card,
      .step-badge,
      .review-card,
      .map-pin-group {
        transition: none !important;
        transform: none !important;
        opacity: 1 !important;
      }

      .faq-panel,
      .faq-plus {
        transition: none !important;
      }

      .btn,
      .form-input,
      .form-textarea {
        transition-duration: 120ms !important;
      }
    }
  </style>
</head>
<body>

  <!-- 1. HEADER -->
  <header class="site-header">
    <div class="container header-inner">
      <div class="header-brand-group">
        <a href="#" class="brand-name">
          <span>Kfz-Werkstatt</span>
          <span>Janusz Kotlowski</span>
        </a>
        <a href="tel:+494089728599" class="header-phone" aria-label="Telefonnummer 040 89 72 85 99 anrufen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <span>040 89 72 85 99</span>
        </a>
      </div>

      <nav class="header-nav" aria-label="Hauptnavigation">
        <a href="#leistungen">Leistungen</a>
        <a href="#warum-wir">Warum wir</a>
        <a href="#ablauf">Ablauf</a>
        <a href="#bewertungen">Bewertungen</a>
        <a href="#faq">FAQ</a>
      </nav>

      <a href="#termin" class="btn btn-dark header-cta">Termin anfragen</a>
    </div>
  </header>

  <main>
    <!-- 2. HERO -->
    <section class="hero" id="hero">
      <div class="hero-bg-wrap">
        <img
          src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/0.jpg"
          alt="Foto: Werkstatt – Fahrzeug auf einer Zwei-Säulen-Hebebühne in der Kfz-Werkstatt"
          class="hero-bg-img"
          data-img="0"
          width="1440"
          height="630"
        >
      </div>

      <div class="container">
        <div class="hero-block">
          <div class="hero-content">
            <h1 class="hero-title">
              <span class="hero-line-mask"><span class="hero-line">Ihre Kfz-</span></span>
              <span class="hero-line-mask"><span class="hero-line">Werkstatt in</span></span>
              <span class="hero-line-mask"><span class="hero-line">Hamburg-</span></span>
              <span class="hero-line-mask"><span class="hero-line">Billbrook</span></span>
            </h1>
            <p class="hero-subline hero-fade">
              Inspektion, Reparatur und Wartung für alle Marken – ehrlich, schnell und zu fairen Preisen. Montag bis Samstag für Sie da.
            </p>
            <div class="hero-actions hero-fade">
              <a href="tel:+494089728599" class="btn btn-white">Jetzt anrufen</a>
              <a href="#termin" class="btn btn-outline-white">Termin anfragen</a>
            </div>
            <p class="hero-trust hero-fade">★ 4,4 bei Google · über 140 Bewertungen · Mo–Sa 8–18 Uhr</p>
          </div>

          <aside class="hero-card" aria-label="Direktkontakt und Termin">
            <p class="hero-card-label">Termin anfragen</p>
            <p class="hero-card-text">
              Schnell &amp; unkompliziert: Rufen Sie direkt an oder nutzen Sie das Kontaktformular unten auf der Seite. Wir melden uns zeitnah mit einem Termin.
            </p>
            <a href="tel:+494089728599" class="hero-card-phone">040 89 72 85 99</a>
            <ul class="hero-card-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <span>Mo–Sa: 08:00–18:00 Uhr</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <span>Billbrookdeich 60, Hamburg</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                <span>Alle Marken · Freie Werkstatt</span>
              </li>
            </ul>
            <a href="#termin" class="btn btn-dark btn-full hero-card-btn">Termin anfragen</a>
          </aside>
        </div>
      </div>
    </section>

    <!-- 3. LEISTUNGEN -->
    <section class="section-services" id="leistungen">
      <div class="container">
        <h2 class="section-title">Leistungen</h2>
        <div class="services-grid">
          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 17h14M6 17v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6l2-5h14l2 5v6a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2"/>
                <circle cx="7.5" cy="14" r="1"/>
                <circle cx="16.5" cy="14" r="1"/>
                <polyline points="9 5 11 7 15 3"/>
              </svg>
            </div>
            <h3 class="service-title">Inspektion &amp; Wartung</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="8"/>
                <circle cx="12" cy="12" r="3"/>
                <path d="M18 6.5a9 9 0 0 1 2.5 5.5"/>
                <line x1="12" y1="6" x2="12" y2="7.5"/>
                <line x1="12" y1="16.5" x2="12" y2="18"/>
              </svg>
            </div>
            <h3 class="service-title">Bremsen</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 13h4l2-3h7l4-2 1 1-4 4v5H5a2 2 0 0 1-2-2v-3z"/>
                <line x1="9" y1="10" x2="9" y2="7"/>
                <line x1="7" y1="7" x2="11" y2="7"/>
                <path d="M20 14c1 1.5 1 3 0 3.5s-2 0-2-1.5 1-2 2-2z"/>
              </svg>
            </div>
            <h3 class="service-title">Ölwechsel</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.3 4.3L2.8 17.5A1.5 1.5 0 0 0 4.1 19.7h15.8a1.5 1.5 0 0 0 1.3-2.2L13.7 4.3a2 2 0 0 0-3.4 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <circle cx="12" cy="16" r="0.75"/>
              </svg>
            </div>
            <h3 class="service-title">Fehlerdiagnose</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 12h4l2-4h6l2 4h4"/>
                <rect x="7" y="12" width="10" height="5" rx="2"/>
                <line x1="19" y1="9" x2="21" y2="7"/>
                <line x1="19" y1="15" x2="21" y2="17"/>
              </svg>
            </div>
            <h3 class="service-title">Auspuff &amp; Abgasanlage</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="10" cy="12" r="4"/>
                <circle cx="10" cy="12" r="1.5"/>
                <circle cx="18" cy="16" r="2.5"/>
                <line x1="10" y1="6" x2="10" y2="8"/>
                <line x1="10" y1="16" x2="10" y2="18"/>
                <line x1="4" y1="12" x2="6" y2="12"/>
                <line x1="14" y1="12" x2="16" y2="12"/>
              </svg>
            </div>
            <h3 class="service-title">Kupplung &amp; Getriebe</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="5" width="16" height="9" rx="2"/>
                <line x1="8" y1="9.5" x2="16" y2="9.5"/>
                <path d="M8 17c0 1.5-1 2.5-1 3"/>
                <path d="M12 17c0 1.5-1 2.5-1 3"/>
                <path d="M16 17c0 1.5-1 2.5-1 3"/>
              </svg>
            </div>
            <h3 class="service-title">Klimaservice</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <circle cx="12" cy="12" r="6"/>
                <polyline points="9.5 12 11.2 13.8 14.8 10.2"/>
              </svg>
            </div>
            <h3 class="service-title">HU/AU-Vorbereitung</h3>
          </div>

          <div class="service-item">
            <div class="service-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <circle cx="12" cy="12" r="5"/>
                <circle cx="12" cy="12" r="1.5"/>
                <line x1="12" y1="7" x2="12" y2="10.5"/>
                <line x1="12" y1="13.5" x2="12" y2="17"/>
                <line x1="7" y1="12" x2="10.5" y2="12"/>
                <line x1="13.5" y1="12" x2="17" y2="12"/>
              </svg>
            </div>
            <h3 class="service-title">Reifenservice</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. WARUM WIR -->
    <section class="section-benefits" id="warum-wir">
      <div class="container">
        <h2 class="section-title">Warum wir</h2>
        <div class="benefits-grid">
          <div class="benefit-item">
            <svg class="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 17h14M6 17v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6l2-5h14l2 5v6a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2"/>
              <circle cx="7.5" cy="14" r="1"/>
              <circle cx="16.5" cy="14" r="1"/>
            </svg>
            <h3 class="benefit-title">Alle Marken</h3>
            <p class="benefit-desc">VW, BMW, Mercedes, Opel und viele mehr.</p>
          </div>

          <div class="benefit-item">
            <svg class="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              <circle cx="9" cy="12" r="0.75"/>
              <circle cx="12" cy="12" r="0.75"/>
              <circle cx="15" cy="12" r="0.75"/>
            </svg>
            <h3 class="benefit-title">Ehrliche Beratung</h3>
            <p class="benefit-desc">Erklärung zu jedem Arbeitsschritt und jeder Position.</p>
          </div>

          <div class="benefit-item">
            <svg class="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <circle cx="12" cy="9.5" r="2.5"/>
              <path d="M7.5 17.5a5 5 0 0 1 9 0"/>
            </svg>
            <h3 class="benefit-title">Feste Ansprechperson</h3>
            <p class="benefit-desc">Sie wissen immer, wer an Ihrem Fahrzeug arbeitet.</p>
          </div>

          <div class="benefit-item">
            <svg class="benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="17" rx="2"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
              <polyline points="9 15 11 17 15 13"/>
            </svg>
            <h3 class="benefit-title">Auch samstags geöffnet</h3>
            <p class="benefit-desc">Bequem im Feierabend oder am Wochenende.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. SO LÄUFT'S AB -->
    <section class="section-steps" id="ablauf">
      <div class="container">
        <h2 class="section-title">So läuft’s ab</h2>
        <div class="steps-grid" data-reveal>
          <div class="step-item">
            <span class="step-badge">1</span>
            <h3 class="step-title">Termin anfragen</h3>
            <p class="step-desc">Rufen Sie an oder senden Sie eine Anfrage über das Formular. Wir bestätigen den Termin schnell.</p>
          </div>

          <div class="step-item">
            <span class="step-badge">2</span>
            <h3 class="step-title">Fahrzeug bringen</h3>
            <p class="step-desc">Bringen Sie Ihr Fahrzeug in die Werkstatt. Bei Bedarf holen wir es auch ab.</p>
          </div>

          <div class="step-item">
            <span class="step-badge">3</span>
            <h3 class="step-title">Abholen</h3>
            <p class="step-desc">Nach der Reparatur informieren wir Sie. Das Fahrzeug ist wieder bereit für die Straße.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. BEWERTUNGEN -->
    <section class="section-reviews" id="bewertungen">
      <div class="container">
        <h2 class="section-title">Bewertungen</h2>
        <div class="reviews-grid" data-reveal>
          <article class="review-card">
            <div class="review-top">
              <div class="review-author">
                <img
                  src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/3.jpg"
                  alt="Porträt Michael B."
                  class="review-avatar"
                  data-img="1"
                  width="42"
                  height="42"
                >
                <div>
                  <div class="review-name">Michael B.</div>
                  <div class="review-source">Google Bewertung</div>
                </div>
              </div>
              <div class="review-stars" aria-label="5 von 5 Sternen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
              </div>
            </div>
            <h3 class="review-title">Schnelle Reparatur zum fairen Preis</h3>
            <p class="review-excerpt">Sehr zufrieden mit der Werkstatt. Faire Preise, schnelle Arbeit und eine ehrliche Beratung. Kann ich nur weiterempfehlen.</p>
            <span class="review-initial" aria-hidden="true">M</span>
          </article>

          <article class="review-card">
            <div class="review-top">
              <div class="review-author">
                <img
                  src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/4.jpg"
                  alt="Porträt Sandra K."
                  class="review-avatar"
                  data-img="2"
                  width="42"
                  height="42"
                >
                <div>
                  <div class="review-name">Sandra K.</div>
                  <div class="review-source">Google Bewertung</div>
                </div>
              </div>
              <div class="review-stars" aria-label="5 von 5 Sternen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
              </div>
            </div>
            <h3 class="review-title">Ehrlich und kompetent</h3>
            <p class="review-excerpt">Ich wurde gut informiert und habe genau verstanden, was gemacht werden musste. Das gibt Sicherheit.</p>
            <span class="review-initial" aria-hidden="true">S</span>
          </article>

          <article class="review-card">
            <div class="review-top">
              <div class="review-author">
                <img
                  src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/5.jpg"
                  alt="Porträt Thomas R."
                  class="review-avatar"
                  data-img="3"
                  width="42"
                  height="42"
                >
                <div>
                  <div class="review-name">Thomas R.</div>
                  <div class="review-source">Google Bewertung</div>
                </div>
              </div>
              <div class="review-stars" aria-label="5 von 5 Sternen">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>
              </div>
            </div>
            <h3 class="review-title">Termin wurde eingehalten</h3>
            <p class="review-excerpt">Pünktlich, freundlich und kompetent. Mein Auto wurde wie vereinbart repariert. Sehr zu empfehlen.</p>
            <span class="review-initial" aria-hidden="true">T</span>
          </article>
        </div>

        <div class="reviews-link-wrap">
          <a href="https://www.google.com/maps/search/?api=1&query=Kfz-Werkstatt+Janusz+Kotlowski+Billbrookdeich+60+22113+Hamburg" target="_blank" rel="noopener noreferrer" class="reviews-link">
            Alle Bewertungen bei Google ansehen →
          </a>
        </div>
      </div>
    </section>

    <!-- 7. FAQ -->
    <section class="section-faq" id="faq">
      <div class="faq-bg-wrap">
        <img
          src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/1.jpg"
          alt="Foto: Inhaber bei der Arbeit am Fahrzeug auf der Hebebühne"
          class="faq-bg-img"
          data-img="4"
          width="1440"
          height="690"
        >
      </div>

      <div class="container faq-grid">
        <h2 class="faq-heading">Frequently Asked<br>Questions</h2>

        <div class="faq-list">
          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Brauche ich einen Termin?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Repariert ihr alle Marken?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Bleibt die Herstellergarantie erhalten?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Kriege ich vorher einen Kostenvoranschlag?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Seid ihr auch samstags geöffnet?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>

          <div class="faq-item">
            <button type="button" class="faq-trigger" aria-expanded="false">
              <span>Wo finde ich euch?</span>
              <span class="faq-plus" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel">
              <div class="faq-panel-inner">
                <p class="faq-answer">Rufen Sie uns unter 040 89 72 85 99 an – wir beantworten Ihre Fragen gerne persönlich.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. ANFAHRT -->
    <section class="section-location" id="anfahrt">
      <div class="container">
        <h2 class="section-title">Anfahrt</h2>
        <div class="location-grid">
          <div class="location-info">
            <p class="location-address">Billbrookdeich 60, 22113 Hamburg</p>
            <p class="location-subheading">Öffnungszeiten:</p>
            <table class="hours-table" aria-label="Öffnungszeiten">
              <tbody>
                <tr>
                  <td>Mo–Sa</td>
                  <td>08:00–18:00 Uhr</td>
                </tr>
                <tr>
                  <td>So &amp; Feiertage</td>
                  <td>Geschlossen</td>
                </tr>
              </tbody>
            </table>

            <p class="directions-heading">So kommen Sie hin:</p>
            <p class="directions-text">
              Die Werkstatt liegt im Hamburger Stadtteil Billbrook, direkt am Billbrookdeich. Mit dem Auto über die Elbbrücken oder über die A7 Abfahrt Hamburg-Volkspark. Parkplätze sind direkt vor der Tür vorhanden. Mit dem ÖPNV ist die Werkstatt gut erreichbar – die Haltestelle ist nur wenige Minuten zu Fuß entfernt.
            </p>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Billbrookdeich+60,+22113+Hamburg"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-dark location-btn"
            >
              Anfahrt planen
            </a>
          </div>

          <div class="map-frame" data-reveal="half" role="img" aria-label="Straßenkarte von Hamburg-Billbrook mit Standort Billbrookdeich 60">
            <svg class="map-svg" viewBox="0 0 640 412" xmlns="http://www.w3.org/2000/svg">
              <rect width="640" height="412" fill="#f2f2ef"/>
              <!-- Street grid -->
              <g stroke="#dcdcd8" stroke-width="1.5" fill="none">
                <line x1="0" y1="68" x2="640" y2="68"/>
                <line x1="0" y1="142" x2="640" y2="142"/>
                <line x1="0" y1="224" x2="640" y2="224"/>
                <line x1="0" y1="306" x2="640" y2="306"/>
                <line x1="0" y1="370" x2="640" y2="370"/>
                <line x1="92" y1="0" x2="92" y2="412"/>
                <line x1="210" y1="0" x2="210" y2="412"/>
                <line x1="340" y1="0" x2="340" y2="412"/>
                <line x1="472" y1="0" x2="472" y2="412"/>
                <line x1="576" y1="0" x2="576" y2="412"/>
              </g>
              <!-- Main arteries -->
              <g stroke="#dcdcd8" stroke-width="5" fill="none" stroke-linecap="round">
                <path d="M -20 170 L 660 120"/>
                <path d="M 278 -10 L 240 422"/>
                <path d="M 410 -10 L 495 422"/>
              </g>
              <!-- Street labels -->
              <g fill="#6d6a64" font-family="Arial, sans-serif" font-size="12">
                <text x="58" y="58">Fischbeckredder</text>
                <text x="364" y="58">Ohebrook</text>
                <text x="492" y="108">Norder St.</text>
                <text x="160" y="176" font-weight="700">Billbrookdeich</text>
                <text x="82" y="294">Finkenwerderstraße</text>
                <text x="458" y="346">Lohbrügge</text>
              </g>
              <!-- Location Pin K -->
              <g class="map-pin-group" transform="translate(268, 138)">
                <circle cx="0" cy="0" r="17" fill="#222222" filter="drop-shadow(0 2px 6px rgba(0,0,0,0.25))"/>
                <text x="0" y="7" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="22" font-weight="700">K</text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. CALL BAND -->
    <section class="section-call">
      <div class="call-bg-wrap">
        <img
          src="https://tryjuice.ai/api/photos/59e0f855-2327-4b77-8c5a-ed0179abc318/2.jpg"
          alt="Foto: Werkstatt – Mechaniker bei der Arbeit unter einem angehobenen Fahrzeug"
          class="call-bg-img"
          data-img="5"
          width="1440"
          height="410"
        >
      </div>

      <div class="container call-inner">
        <div class="call-left">
          <svg class="call-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          <h2 class="call-heading">Schnell &amp; unkompliziert:<br>Rufen Sie uns direkt an</h2>
        </div>

        <div class="call-right">
          <a href="tel:+494089728599" class="call-number">040 89 72 85 99</a>
          <p class="call-hours">Mo–Sa: 08:00–18:00 Uhr</p>
        </div>
      </div>
    </section>

    <!-- 10. CONTACT -->
    <section class="section-contact" id="termin">
      <div class="container contact-grid">
        <div>
          <h2 class="contact-heading">Termin anfragen</h2>
          <p class="contact-intro">
            Füllen Sie das Formular aus – wir melden uns schnell mit einem passenden Termin. Alternativ rufen Sie direkt an: <a href="tel:+494089728599">040 89 72 85 99</a>
          </p>
        </div>

        <form class="contact-form" id="contactForm" novalidate>
          <input type="text" name="name" class="form-input" placeholder="Name *" required aria-label="Name (Pflichtfeld)">
          <input type="tel" name="phone" class="form-input" placeholder="Telefon *" required aria-label="Telefon (Pflichtfeld)">
          <input type="email" name="email" class="form-input" placeholder="E-Mail" aria-label="E-Mail">
          <input type="text" name="vehicle" class="form-input" placeholder="Fahrzeug (Marke, Modell, Baujahr)" aria-label="Fahrzeug (Marke, Modell, Baujahr)">
          <input type="text" name="plate" class="form-input" placeholder="Kennzeichen (optional)" aria-label="Kennzeichen (optional)">
          <textarea name="message" class="form-textarea" placeholder="Was soll gemacht werden? *" required aria-label="Was soll gemacht werden? (Pflichtfeld)"></textarea>

          <label class="form-consent">
            <input type="checkbox" name="privacy" required>
            <span>Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Daten zu.</span>
          </label>

          <button type="submit" class="btn btn-dark btn-full form-submit">Anfrage senden</button>
          <p class="form-status" id="formStatus" role="status" aria-live="polite">
            Vielen Dank für Ihre Anfrage! Wir melden uns zeitnah bei Ihnen.
          </p>
        </form>
      </div>
    </section>
  </main>

  <!-- 11. FOOTER -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          Kfz-Werkstatt<br>Janusz Kotlowski
        </div>
        <div>
          Billbrookdeich 60<br>22113 Hamburg<br>
          <a href="tel:+494089728599" class="footer-phone">040 89 72 85 99</a>
        </div>
        <div class="footer-hours">
          Mo–Sa: 08:00–18:00 Uhr<br>
          So: Geschlossen
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Kfz-Werkstatt Janusz Kotlowski</span>
        <a href="#impressum">Impressum</a>
        <a href="#datenschutz">Datenschutz</a>
        <span>Made by godezign®</span>
      </div>
    </div>
  </footer>

  <!-- MOBILE STICKY BAR -->
  <div class="mobile-bar" role="region" aria-label="Schnellkontakt">
    <a href="tel:+494089728599" class="mobile-bar-call">Anrufen</a>
    <a href="#termin" class="mobile-bar-book">Termin anfragen</a>
  </div>

  <script>
    (function () {
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Hero entrance
      var hero = document.getElementById('hero');
      if (hero) {
        if (prefersReduced) {
          hero.classList.add('is-loaded');
        } else {
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              hero.classList.add('is-loaded');
            });
          });
        }
      }

      // 2. Hero subtle scroll parallax
      if (!prefersReduced && hero) {
        var heroImg = hero.querySelector('.hero-bg-img');
        var ticking = false;
        window.addEventListener('scroll', function () {
          if (!ticking && heroImg) {
            ticking = true;
            requestAnimationFrame(function () {
              var scrollY = window.scrollY || window.pageYOffset;
              if (scrollY <= hero.offsetHeight + 100) {
                heroImg.style.transform = 'translate3d(0, ' + Math.round(scrollY * 0.2) + 'px, 0) scale(1)';
              }
              ticking = false;
            });
          }
        }, { passive: true });
      }

      // 3. Scroll reveals (steps, reviews, map pin)
      var revealEls = document.querySelectorAll('[data-reveal]');
      if (prefersReduced || !('IntersectionObserver' in window)) {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      } else {
        revealEls.forEach(function (el) {
          var threshold = el.getAttribute('data-reveal') === 'half' ? 0.5 : 0.15;
          var obs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
              }
            });
          }, { threshold: threshold });
          obs.observe(el);
        });
      }

      // 4. FAQ Accordion
      var faqTriggers = document.querySelectorAll('.faq-trigger');
      faqTriggers.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var item = btn.closest('.faq-item');
          var isOpen = item.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      });

      // 5. Contact Form Submission
      var form = document.getElementById('contactForm');
      var statusEl = document.getElementById('formStatus');
      if (form && statusEl) {
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          statusEl.classList.add('is-visible');
          form.reset();
        });
      }
    })();
  </script>
</body>
</html>