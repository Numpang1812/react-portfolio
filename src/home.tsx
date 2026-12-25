import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import './home.css'
import selfPortrait from './assets/self-portrait-Photoroom.png'
import Experience from './components/experience'
import Education from './components/education'
import {
    SiHtml5, SiCss3, SiJavascript, SiTypescript, SiReact,
    SiLaravel, SiPython, SiCplusplus, SiNodedotjs,
    SiGithub, SiAmazonwebservices, SiMysql, SiPhp,
    SiDart, SiFlutter, SiSvelte, SiSqlite, SiTurso,
    SiGooglecloud, SiSupabase, SiVercel, SiC, SiCloudinary, SiGit, SiSonarqube, SiCentos,
    SiKalilinux, SiDocker, SiCloudflare, SiDiscord, SiExpo, SiFirebase, SiGoogledrive,
    SiGooglesheets, SiGradle, SiResend, SiTelegram, SiOpenai, SiClaude, SiRender, SiPostgresql, SiUbuntu, SiRedis
} from 'react-icons/si'
import { FaJava, FaWindows, FaMoon, FaCode } from 'react-icons/fa6'
import { 
    HiOutlineArrowUpRight, 
    HiOutlineDocumentText, 
    HiOutlineEnvelope, 
    HiSparkles, 
    HiOutlineCheck,
    HiOutlineGlobeAlt, HiOutlineBanknotes, HiOutlineCircleStack, HiOutlineQrCode
} from 'react-icons/hi2'
import CV from './assets/CV 2026.pdf'
import { useTheme } from './useTheme'
import SeasonalParticles from './components/particles'
import PangGPT from './components/PangGPT'
import ProjectSlideshow, { type ProjectGroup } from './components/ProjectSlideshow'
import { useScrollReveal } from './useScrollReveal'

const DeepSeekIcon = () => (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
        <path d="M23.748 4.651c-.254-.124-.364.113-.512.233-.051.04-.094.09-.137.137-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.155-.708-.311-.955-.65-.172-.24-.219-.509-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.094.172.187.129.323-.082.28-.18.553-.266.833-.055.179-.137.218-.328.14a5.5 5.5 0 0 1-1.737-1.179c-.857-.828-1.631-1.743-2.597-2.46a12 12 0 0 0-.689-.47c-.985-.957.13-1.743.387-1.836.27-.098.094-.433-.778-.428-.872.003-1.67.295-2.687.685a3 3 0 0 1-.465.136 9.6 9.6 0 0 0-2.883-.101c-1.885.21-3.39 1.1-4.497 2.622C.082 8.776-.231 10.854.152 13.02c.403 2.284 1.568 4.175 3.36 5.653 1.857 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.132-.284 4.994-1.86.47.234.962.328 1.78.398.629.058 1.235-.031 1.705-.129.735-.155.684-.836.418-.961-2.155-1.004-1.682-.595-2.112-.926 1.095-1.295 2.768-3.598 3.284-6.733.05-.346.115-.834.108-1.114-.004-.171.035-.238.23-.257a4.2 4.2 0 0 0 1.545-.475c1.397-.763 1.96-2.016 2.093-3.517.02-.23-.004-.467-.247-.588M11.58 18.168c-2.088-1.642-3.101-2.183-3.52-2.16-.39.024-.32.472-.234.763.09.288.207.487.371.74.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.168-1.361-.801-2.5-1.86-3.301-3.306-.775-1.393-1.225-2.888-1.299-4.482-.02-.385.094-.522.477-.592a4.7 4.7 0 0 1 1.53-.038c2.131.311 3.946 1.264 5.467 2.774.868.86 1.525 1.887 2.202 2.89.72 1.066 1.494 2.082 2.48 2.915.348.291.626.513.892.677-.802.09-2.14.109-3.055-.615zm1.001-6.44a.306.306 0 0 1 .415-.287.3.3 0 0 1 .113.074.3.3 0 0 1 .086.214c0 .17-.136.307-.308.307a.303.303 0 0 1-.306-.307m3.11 1.596c-.2.081-.4.151-.591.16a1.25 1.25 0 0 1-.798-.254c-.274-.23-.47-.358-.551-.758a1.7 1.7 0 0 1 .015-.588c.07-.327-.007-.537-.238-.727-.188-.156-.426-.199-.689-.199a.6.6 0 0 1-.254-.078.253.253 0 0 1-.114-.358 1 1 0 0 1 .192-.21c.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.392.451.462.576.685.915.176.264.336.536.446.848.066.194-.02.353-.25.45" />
    </svg>
);

const QwenIcon = () => (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
        <path d="M23.919 14.545 20.817 9.17l1.47-2.544a.56.56 0 0 0 0-.566l-1.633-2.83a.57.57 0 0 0-.49-.283h-6.207L12.487.402a.57.57 0 0 0-.49-.284H8.732a.56.56 0 0 0-.49.284L5.139 5.775h-2.94a.56.56 0 0 0-.49.284L.077 8.887a.56.56 0 0 0 0 .567L3.18 14.83l-1.47 2.545a.56.56 0 0 0 0 .566l1.634 2.83a.57.57 0 0 0 .49.283h6.205l1.47 2.545a.57.57 0 0 0 .49.284h3.266a.57.57 0 0 0 .49-.284l3.104-5.375h2.94a.57.57 0 0 0 .49-.283l1.634-2.828a.55.55 0 0 0-.004-.568M8.733.686l1.634 2.828-1.634 2.828H21.8L20.164 9.17H7.425L5.63 6.06Zm1.306 19.801-6.205-.002 1.634-2.83h3.265L2.201 6.344h3.267q3.182 5.517 6.367 11.032zm10.124-5.66L18.53 12l-6.532 11.315-1.634-2.83c2.129-3.673 4.25-7.351 6.373-11.028h3.592l3.102 5.374z" />
    </svg>
);

const toolkit = {
    languages: [
        { name: "HTML5", icon: <SiHtml5 /> },
        { name: "CSS", icon: <SiCss3 /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "TypeScript", icon: <SiTypescript /> },
        { name: "Python", icon: <SiPython /> },
        { name: "Java", icon: <FaJava /> },
        { name: "C", icon: <SiC /> },
        { name: "C++", icon: <SiCplusplus /> },
        { name: "PHP", icon: <SiPhp /> },
        { name: "Dart", icon: <SiDart /> },
    ],
    frameworks: [
        { name: "React", icon: <SiReact /> },
        { name: "React Native", icon: <SiReact /> },
        { name: "Expo", icon: <SiExpo /> },
        { name: "Laravel", icon: <SiLaravel /> },
        { name: "Flutter", icon: <SiFlutter /> },
        { name: "Svelte", icon: <SiSvelte /> },
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "Gradle", icon: <SiGradle /> },
    ],
    aiTools: [
        { name: "Codex", icon: <SiOpenai /> },
        { name: "Claude Code", icon: <SiClaude /> },
        { name: "Antigravity", icon: <HiSparkles /> },
        { name: "DeepSeek", icon: <DeepSeekIcon /> },
        { name: "Qwen", icon: <QwenIcon /> },
    ],
    databases: [
        { name: "MySQL", icon: <SiMysql /> },
        { name: "PostgreSQL", icon: <SiPostgresql /> },
        { name: "SQLite", icon: <SiSqlite /> },
        { name: "Redis", icon: <SiRedis /> },
        { name: "NoSQL", icon: <HiOutlineCircleStack /> },
    ],
    devOps: [
        { name: "GitHub", icon: <SiGithub /> },
        { name: "Git", icon: <SiGit/> },
        { name: "Vercel", icon: <SiVercel /> },
        { name: "Cloudflare", icon: <SiCloudflare /> },
        { name: "Firebase Hosting", icon: <SiFirebase /> },
        { name: "Render", icon: <SiRender /> },
        { name: "SonarQube", icon: <SiSonarqube /> },
    ],
    cloudServices: [
        { name: "Google Cloud", icon: <SiGooglecloud /> },
        { name: "AWS", icon: <SiAmazonwebservices /> },
        { name: "Cloudinary", icon: <SiCloudinary /> },
        { name: "Supabase", icon: <SiSupabase /> },
        { name: "Cloudflare", icon: <SiCloudflare /> },
        { name: "Firestore", icon: <SiFirebase /> },
        { name: "Turso", icon: <SiTurso /> },
    ],
    apiIntegrations: [
        { name: "Toanchet Pay API", icon: <HiOutlineBanknotes /> },
        { name: "KHQR", icon: <HiOutlineQrCode /> },
        { name: "Google Drive API", icon: <SiGoogledrive /> },
        { name: "Google Sheets API", icon: <SiGooglesheets /> },
        { name: "Discord", icon: <SiDiscord /> },
        { name: "Telegram Bot", icon: <SiTelegram /> },
        { name: "Resend", icon: <SiResend /> },
        { name: "Nodemailer", icon: <HiOutlineEnvelope /> },
    ],
    operatingSystems: [
        { name: "Windows", icon: <FaWindows /> },
        { name: "Ubuntu", icon: <SiUbuntu /> },
        { name: "CentOS", icon: <SiCentos /> },
        { name: "Kali Linux", icon: <SiKalilinux /> },
        { name: "Docker", icon: <SiDocker /> },
    ],
};

function Home() {
    const { t, i18n } = useTranslation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useTheme();
    useScrollReveal();

    useEffect(() => {
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div className='home-container'>
            <header className='main-header'>
                <div className='header-inner'>
                    <HomeHeader isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                    <NavigationBar />
                </div>
            </header>
            
            <MobileNavDrawer isOpen={isMenuOpen} onClose={closeMenu} />

            <SeasonalParticles />

            <main className='page-content'>
                {/* Hero Section */}
                <section className='hero-section' id="home">
                    <div className='hero-layout'>
                        <div className='hero-content reveal-init'>
                            <div className='status-badge'>
                                <span className='status-dot' />
                                <span>Software Developer &bull; Junior @ AUPP</span>
                            </div>
                            <h1 className='hero-title'>{t('home.greeting')}</h1>
                            <p className='hero-subtitle'>{t('home.intro1')}</p>
                            <p className='hero-desc'>{t('home.intro2')}</p>

                            <div className='hero-cta-group'>
                                <a href="#projects" className='btn-primary'>
                                    <span>{t('nav.projects')}</span>
                                    <HiOutlineArrowUpRight className='btn-icon' />
                                </a>
                                <a href="#contact" className='btn-secondary'>
                                    <HiOutlineEnvelope className='btn-icon' />
                                    <span>{t('nav.contact')}</span>
                                </a>
                                <button 
                                    onClick={() => window.open(CV)} 
                                    className='btn-ghost'
                                    title={t('footer.viewCV')}
                                >
                                    <HiOutlineDocumentText className='btn-icon' />
                                    <span>CV</span>
                                </button>
                            </div>
                        </div>

                        <div className='hero-visual reveal-init stagger-2'>
                            <div className='avatar-halo' />
                            <div className='avatar-frame'>
                                <img 
                                    src={selfPortrait} 
                                    alt="Piseth Tyvirakpoung" 
                                    className='avatar-img'
                                    width={340} 
                                    height={460} 
                                />
                                <div className='avatar-floating-badge'>
                                    <HiSparkles className='badge-sparkle-icon' />
                                    <span>Tech &bull; Code &bull; Build</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <Education />
                <Experience />
                <ToolKit />
                <Projects />
                
                <section className='main-footer' id="contact">
                    <Footer />
                </section>
                
                <footer className='copyright-section'>
                    <p className='copyright-text'>{t('copyright')}</p>
                </footer>
            </main>

            <PangGPT />
        </div>
    )
}

function HomeHeader({ isMenuOpen, setIsMenuOpen }: { isMenuOpen: boolean, setIsMenuOpen: (v: boolean) => void }) {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const [isLangOpen, setIsLangOpen] = useState(false);

    const languages = [
        { code: 'en', label: 'EN', flag: '/english-flag.jpg' },
        { code: 'ja', label: 'JP', flag: '/japan-flag.jpg' },
        { code: 'km', label: 'KH', flag: '/cambodia-flag.jpg' },
    ];

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

    const handleLanguageChange = (code: string) => {
        i18n.changeLanguage(code);
        setIsLangOpen(false);
    };

    return (
        <div className='header-left-group'>
            <a href="#home" className='brand-logo'>
                <span className='brand-icon'><FaCode /></span>
                <span className='brand-text'>{t('nav.name')}</span>
            </a>

            <div className='header-controls'>
                <div className='language-selector'>
                    <button
                        className='language-button'
                        onClick={() => setIsLangOpen(!isLangOpen)}
                        aria-label="Select language"
                    >
                        <img src={currentLanguage.flag} alt={currentLanguage.label} className='language-flag' />
                        <span className='language-code-text'>{currentLanguage.label}</span>
                        <span className='language-arrow'>{isLangOpen ? '▲' : '▼'}</span>
                    </button>
                    {isLangOpen && (
                        <div className='language-dropdown'>
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    className={`language-option ${lang.code === i18n.language ? 'active' : ''}`}
                                    onClick={() => handleLanguageChange(lang.code)}
                                >
                                    <img src={lang.flag} alt={lang.label} className='language-flag' />
                                    <span>{lang.label}</span>
                                    {lang.code === i18n.language && <HiOutlineCheck className='lang-check-icon' />}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button
                    className="theme-toggle"
                    onClick={toggleTheme}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    title={theme === 'dark' ? 'Autumn day mode' : 'Winter night mode'}
                >
                    {theme === 'dark' ? <FaMoon /> : <span className="griddy-icons--sun" />}
                </button>

                <button 
                    className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`} 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className="hamburger-bar"></span>
                    <span className="hamburger-bar"></span>
                    <span className="hamburger-bar"></span>
                </button>
            </div>
        </div>
    )
}

function NavigationBar() {
    const { t } = useTranslation();

    const navItems = [
        { label: t('nav.home'), href: "#home" },
        { label: t('nav.education'), href: "#education" },
        { label: t('nav.experience'), href: "#experience" },
        { label: t('nav.skills'), href: "#toolkit" },
        { label: t('nav.projects'), href: "#projects" },
        { label: t('nav.contact'), href: "#contact" },
    ];

    return (
        <nav className='nav-bar'>
            <ul className='nav-list'>
                {navItems.map((item) => (
                    <li key={item.label} className='nav-item'>
                        <a href={item.href}>{item.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

function MobileNavDrawer({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const { t } = useTranslation();

    const navItems = [
        { label: t('nav.home'), href: "#home" },
        { label: t('nav.education'), href: "#education" },
        { label: t('nav.experience'), href: "#experience" },
        { label: t('nav.skills'), href: "#toolkit" },
        { label: t('nav.projects'), href: "#projects" },
        { label: t('nav.contact'), href: "#contact" },
    ];

    return (
        <div className={`mobile-nav-drawer ${isOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
                <a 
                    key={item.label} 
                    href={item.href} 
                    className="mobile-nav-item"
                    onClick={onClose}
                >
                    {item.label}
                </a>
            ))}
        </div>
    );
}

function ToolKit() {
    const { t } = useTranslation();
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const formatCategoryName = (name: string) => {
        if (name === 'devOps') return 'DevOps';
        return name
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .trim();
    };

    const getCategoryTranslation = (name: string) => {
        const key = name.toLowerCase();
        if (t(`toolkit.${key}`) !== `toolkit.${key}`) {
            return t(`toolkit.${key}`);
        }
        if (t(`toolkit.${name}`) !== `toolkit.${name}`) {
            return t(`toolkit.${name}`);
        }
        return formatCategoryName(name);
    };

    const categories = Object.keys(toolkit);

    return (
        <section className='toolkit-container' id="toolkit">
            <div className='section-heading-wrapper reveal-init'>
                <span className='section-tag'>Expertise</span>
                <h2 className='section-title'>{t('toolkit.title')}</h2>
                <div className='section-divider' />
            </div>

            {/* Category filter pills */}
            <div className='toolkit-filter-tabs reveal-init'>
                <button
                    className={`toolkit-tab ${selectedCategory === 'all' ? 'active' : ''}`}
                    onClick={() => setSelectedCategory('all')}
                >
                    All Tools
                </button>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`toolkit-tab ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                    >
                        {getCategoryTranslation(cat)}
                    </button>
                ))}
            </div>

            <div className='toolkit-cards-container reveal-init'>
                {Object.entries(toolkit)
                    .filter(([cat]) => selectedCategory === 'all' || selectedCategory === cat)
                    .map(([category, skills]) => (
                    <div key={category} className='toolkit-category-block'>
                        <h3 className='toolkit-category-title'>
                            <span>{getCategoryTranslation(category)}</span>
                            <span className='toolkit-count-badge'>{skills.length}</span>
                        </h3>
                        <div className='toolkit-skills'>
                            {skills.map((skill, index) => (
                                <div key={index} className='skill-tag-wrapper'>
                                    <div className='skill-tag' title={skill.name}>
                                        {skill.icon}
                                    </div>
                                    <span className='skill-tag-name'>{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

function Projects() {
    const { t } = useTranslation();

    const groups = t('projects.groups', { returnObjects: true }) as Record<string, ProjectGroup>;

    return (
        <section className='projects-container' id="projects">
            <div className='section-heading-wrapper reveal-init'>
                <h2 className='section-title'>{t('projects.title')}</h2>
                <div className='section-divider' />
            </div>

            <div className='projects-groups'>
                {Object.entries(groups).map(([key, group]) => (
                    <ProjectSlideshow key={key} id={`projects-${key}`} group={group} />
                ))}
            </div>
        </section>
    )
}

function Footer() {
    const { t } = useTranslation();
    const [isFormVisible, setIsFormVisible] = useState(false);
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [message, setMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [sendError, setSendError] = useState<string | null>(null);
    const [sendSuccess, setSendSuccess] = useState(false);
    const [honeypot, setHoneypot] = useState('');

    useEffect(() => {
        if (!isFormVisible) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsFormVisible(false);
            }
        };

        document.addEventListener('keydown', onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isFormVisible]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSending(true);
        setSendError(null);
        setSendSuccess(false);

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, contact, message, website_confirm: honeypot }),
            });

            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.ok) {
                setSendError(data?.error ?? 'Failed to send message');
                return;
            }

            setSendSuccess(true);
            setName('');
            setContact('');
            setMessage('');

            setTimeout(() => {
                setIsFormVisible(false);
                setSendSuccess(false);
            }, 2000);
        } catch (err) {
            setSendError(String(err));
        } finally {
            setIsSending(false);
        }
    };

    function viewCV() {
        window.open(CV)
    }

    return (
        <div className='footer-inner reveal-init'>
            <div className='footer-badge'>
                <HiOutlineGlobeAlt className='globe-icon' />
                <span>Let's collaborate</span>
            </div>
            <h2 className='footer-heading'>{t('footer.title')}</h2>
            <p className='footer-contact-info'>
                <span>Email: <a href="mailto:pang.jpsoen@gmail.com">pang.jpsoen@gmail.com</a></span>
                <span className='footer-info-dot'>&bull;</span>
                <span>Phone: <a href="tel:+85578685747">+855 78 685 747</a></span>
            </p>

            <div className='footer-action-buttons'>
                <button
                    className='btn-primary'
                    onClick={() => setIsFormVisible(true)}
                >
                    <HiOutlineEnvelope className='btn-icon' />
                    <span>{t('footer.contact')}</span>
                </button>

                <button onClick={() => viewCV()} className='btn-secondary'>
                    <HiOutlineDocumentText className='btn-icon' />
                    <span>{t('footer.viewCV')}</span>
                </button>
            </div>

            {isFormVisible && createPortal(
                <div
                    className='contact-modal-backdrop'
                    role='presentation'
                    onClick={() => setIsFormVisible(false)}
                >
                    <div
                        className='contact-modal'
                        role='dialog'
                        aria-modal='true'
                        aria-label='Contact form'
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className='contact-modal-close'
                            onClick={() => setIsFormVisible(false)}
                            aria-label='Close modal'
                        >
                            ✕
                        </button>

                        <div className='modal-header'>
                            <h3>{t('footer.contact')}</h3>
                            <p>Send a direct inquiry or message</p>
                        </div>

                        <form className='contact-form' onSubmit={handleSubmit}>
                            <div className='form-row'>
                                <div className='form-field'>
                                    <label>{t('footer.nameLabel')}</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder={t('footer.namePlaceholder')}
                                        required
                                    />
                                </div>
                                <div className='form-field'>
                                    <label>{t('footer.contactLabel')}</label>
                                    <input
                                        type="text"
                                        value={contact}
                                        onChange={(e) => setContact(e.target.value)}
                                        placeholder={t('footer.contactPlaceholder')}
                                        required
                                    />
                                </div>
                            </div>
                            <div className='form-field'>
                                <label>{t('footer.messageLabel')}</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder={t('footer.placeholder')}
                                    rows={4}
                                    required
                                />
                            </div>
                            {/* Honeypot */}
                            <input
                                type="text"
                                name="website_confirm"
                                value={honeypot}
                                onChange={(e) => setHoneypot(e.target.value)}
                                style={{ display: 'none' }}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                            <button type="submit" className='btn-submit' disabled={isSending}>
                                {isSending ? t('footer.sending') : t('footer.send')}
                            </button>
                            {sendError && <p className='contact-form-error'>{t('footer.error')}</p>}
                            {sendSuccess && <p className='contact-form-success'>{t('footer.sent')}</p>}
                        </form>
                    </div>
                </div>,
                document.body
            )}
        </div>
    )
}

export default Home
