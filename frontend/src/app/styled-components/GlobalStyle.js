import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    --color-ink: #13212b;
    --color-ink-soft: #3f505c;
    --color-muted: #75858f;
    --color-surface: #ffffff;
    --color-surface-alt: #f2f6f5;
    --color-bg: #e6edeb;
    --color-line: #d3dddb;
    --color-line-strong: #b9c7c4;
    --color-primary: #0d5c63;
    --color-primary-strong: #08464c;
    --color-primary-soft: #d6ebea;
    --color-deep: #0b3a40;
    --color-deep-strong: #072a2e;
    --color-accent: #f0a202;
    --color-accent-strong: #c98500;
    --color-accent-soft: #fdf0d2;
    --color-danger: #b93a26;
    --color-danger-soft: #fbe2dc;
    --color-success: #2d7a4c;
    --color-success-soft: #dceee2;
    --color-on-deep: #e8f1ef;
    --color-on-deep-muted: #9fbab7;

    --font-display: 'Unbounded', 'Golos Text', sans-serif;
    --font-body: 'Golos Text', sans-serif;
    --font-mono: 'IBM Plex Mono', monospace;

    --radius-sm: 6px;
    --radius-md: 10px;
    --shadow-panel: 0 1px 2px rgba(19, 33, 43, 0.06);
    --ring: 0 0 0 3px rgba(13, 92, 99, 0.22);

    --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
    --duration-fast: 160ms;
    --duration-base: 280ms;
    --duration-slow: 520ms;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    min-height: 100vh;
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.5;
    color: var(--color-ink);
    background-color: var(--color-bg);
    background-image:
      linear-gradient(rgba(13, 92, 99, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(13, 92, 99, 0.05) 1px, transparent 1px),
      radial-gradient(ellipse 80% 60% at 100% 0%, rgba(240, 162, 2, 0.1), transparent 60%),
      linear-gradient(180deg, #edf3f1 0%, var(--color-bg) 100%);
    background-size: 32px 32px, 32px 32px, 100% 100%, 100% 100%;
    background-attachment: fixed;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, p {
    margin: 0;
  }

  button, input, select, textarea {
    font: inherit;
    color: inherit;
  }

  ::selection {
    background: var(--color-accent-soft);
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 1ms !important;
      animation-delay: 0ms !important;
      transition-duration: 1ms !important;
    }
  }
`;
