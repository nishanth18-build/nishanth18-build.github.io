@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
    --bg: #070b14;
    --panel: #0e1625;
    --cyan: #42e8f5;
    --blue: #168cff;
    --text: #e8f1ff;
    --muted: #8b9bb4;
    --border: rgba(66, 232, 245, 0.17);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Space Grotesk', sans-serif;
    background: var(--bg);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
    line-height: 1.7;
}

.grid-overlay {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -1;
    background-image:
        linear-gradient(rgba(66,232,245,.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(66,232,245,.035) 1px, transparent 1px);
    background-size: 48px 48px;
}

body::before {
    content: "";
    position: fixed;
    width: 550px;
    height: 550px;
    top: -250px;
    left: 30%;
    background: rgba(0, 136, 255, .12);
    filter: blur(120px);
    border-radius: 50%;
    pointer-events: none;
    z-index: -1;
}

.navbar {
    width: 100%;
    min-height: 82px;
    padding: 20px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 25px;
    border-bottom: 1px solid var(--border);
    background: rgba(7, 11, 20, .85);
    backdrop-filter: blur(16px);
    position: sticky;
    top: 0;
    z-index: 100;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    color: white;
    font-size: 19px;
    font-weight: 700;
    letter-spacing: 2px;
}

.brand-mark {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border: 1px solid var(--cyan);
    border-radius: 9px;
    color: var(--cyan);
}

.brand-dot,
h2 span {
    color: var(--cyan);
}

nav {
    display: flex;
    gap: 28px;
}

nav a {
    color: var(--muted);
    text-decoration: none;
    font-size: 11px;
    letter-spacing: 1.5px;
    transition: .25s;
}

nav a:hover {
    color: var(--cyan);
}

.availability {
    color: #9db3c9;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
    gap: 9px;
}

.status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #43ef9b;
    box-shadow: 0 0 12px #43ef9b;
}

.hero {
    min-height: 690px;
    padding: 110px 10% 80px;
    display: grid;
    grid-template-columns: 1.1fr .9fr;
    align-items: center;
    gap: 70px;
    position: relative;
}

.eyebrow {
    color: var(--cyan);
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    letter-spacing: 2px;
    margin-bottom: 25px;
}

.hero h1 {
    font-size: clamp(48px, 6vw, 82px);
    line-height: 1.04;
    letter-spacing: -4px;
    margin-bottom: 25px;
}

.hero h1 span {
    color: var(--cyan);
    text-shadow: 0 0 35px rgba(66,232,245,.25);
}

.hero-description {
    max-width: 520px;
    color: var(--muted);
    font-size: 15px;
    margin-bottom: 32px;
}

.hero-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.primary-button,
.secondary-button {
    display: inline-block;
    padding: 13px 22px;
    border-radius: 6px;
    text-decoration: none;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    transition: .25s;
}

.primary-button {
    color: #061019;
    background: var(--cyan);
}

.primary-button:hover {
    box-shadow: 0 0 25px rgba(66,232,245,.4);
    transform: translateY(-3px);
}

.secondary-button {
    color: var(--text);
    border: 1px solid var(--border);
}

.secondary-button:hover {
    border-color: var(--cyan);
    color: var(--cyan);
}

.terminal {
    background: rgba(14,22,37,.92);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 25px 80px rgba(0,0,0,.4);
    transform: translateY(10px);
}

.terminal-header {
    background: #121e30;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    border-bottom: 1px solid var(--border);
}

.terminal-header span:last-child {
    margin-left: auto;
}

.terminal-lights {
    display: flex;
    gap: 6px;
}

.terminal-lights i {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #ff6262;
}

.terminal-lights i:nth-child(2) {
    background: #ffc45c;
}

.terminal-lights i:nth-child(3) {
    background: #42e89a;
}

.terminal-body {
    padding: 27px;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    line-height: 2.1;
}

.cyan {
    color: var(--cyan);
}

.terminal-output {
    color: #c0cce0;
    padding-left: 15px;
}

.green {
    color: #43ef9b;
}

.cursor {
    color: var(--cyan);
    animation: blink 1s infinite;
}

@keyframes blink {
    50% { opacity: 0; }
}

.hero-index {
    position: absolute;
    bottom: 30px;
    left: 10%;
    color: #53647a;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 2px;
}

.section {
    padding: 100px 10%;
    border-top: 1px solid rgba(66,232,245,.09);
}

.section h2 {
    font-size: clamp(32px, 4vw, 48px);
    margin-bottom: 35px;
    letter-spacing: -1.5px;
}

.about-card,
.project-card,
.contact-card {
    padding: 35px;
    background: linear-gradient(145deg, #111d30, #0b1220);
    border: 1px solid var(--border);
    border-radius: 12px;
}

.about-card p,
.project-card p,
.contact-card p {
    color: var(--muted);
    font-size: 14px;
    margin-bottom: 15px;
}

.skill-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 18px;
}

.skill-card {
    padding: 25px 20px;
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 10px;
    transition: .3s;
}

.skill-card:hover,
.project-card:hover {
    border-color: var(--cyan);
    transform: translateY(-5px);
    box-shadow: 0 10px 35px rgba(0,0,0,.2);
}

.skill-card > span {
    color: var(--cyan);
    font-family: 'DM Mono', monospace;
    font-size: 12px;
}

.skill-card h3 {
    font-size: 17px;
    margin: 15px 0 5px;
}

.skill-card p {
    color: var(--muted);
    font-size: 12px;
}

.project-card {
    margin-bottom: 20px;
    transition: .3s;
}

.project-number {
    color: var(--cyan);
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    margin-bottom: 18px;
}

.project-card h3 {
    font-size: 22px;
    margin-bottom: 12px;
}

.project-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
}

.project-tags span {
    padding: 6px 12px;
    border: 1px solid var(--border);
    border-radius: 5px;
    color: var(--cyan);
    font-family: 'DM Mono', monospace;
    font-size: 10px;
}

.project-status {
    color: #43ef9b;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 1px;
}

.upcoming .project-status {
    color: var(--muted);
}

.contact-card a {
    display: inline-block;
    color: var(--cyan);
    margin: 10px 0 20px;
    text-decoration: none;
}

.contact-card a:hover {
    text-shadow: 0 0 15px var(--cyan);
}

footer {
    padding: 30px 10%;
    display: flex;
    justify-content: space-between;
    gap: 15px;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    letter-spacing: 1px;
}

@media (max-width: 850px) {
    .navbar {
        padding: 18px 5%;
        flex-wrap: wrap;
    }

    nav {
        gap: 15px;
    }

    .availability {
        display: none;
    }

    .hero {
        grid-template-columns: 1fr;
        padding: 85px 7%;
        gap: 45px;
    }

    .hero-index {
        left: 7%;
    }

    .section {
        padding: 75px 7%;
    }

    .skill-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 520px) {
    .navbar {
        justify-content: center;
    }

    nav {
        width: 100%;
        justify-content: center;
        gap: 17px;
        flex-wrap: wrap;
    }

    nav a {
        font-size: 9px;
    }

    .hero {
        padding-top: 65px;
    }

    .hero h1 {
        font-size: 49px;
        letter-spacing: -2px;
    }

    .hero-description {
        font-size: 13px;
    }

    .terminal-body {
        padding: 18px;
        font-size: 10px;
    }

    .skill-grid {
        grid-template-columns: 1fr;
    }

    .about-card,
    .project-card,
    .contact-card {
        padding: 23px;
    }

    footer {
        flex-direction: column;
        text-align: center;
    }
}
