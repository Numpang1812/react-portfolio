import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { IconType } from 'react-icons';
import { FaJava, FaWindows } from 'react-icons/fa6';
import {
    HiChevronLeft, HiChevronRight, HiOutlineArrowUpRight, HiOutlineArrowUpTray, HiOutlineArrowUturnLeft,
    HiOutlineCircleStack, HiOutlineClock, HiOutlineCloudArrowUp, HiOutlineCodeBracket, HiOutlineCpuChip,
    HiOutlineArrowsRightLeft, HiOutlineBanknotes, HiOutlineBeaker, HiOutlineChartBar, HiOutlineDocumentArrowDown, HiOutlineDocumentText, HiOutlineGlobeAlt,
    HiOutlineCommandLine, HiOutlineCube, HiOutlineEnvelope, HiOutlineLanguage, HiOutlineLink, HiOutlineLockClosed,
    HiOutlineMagnifyingGlass, HiOutlineMap, HiOutlineMapPin, HiOutlineMicrophone, HiOutlineQrCode, HiOutlineQueueList,
    HiOutlineServer, HiOutlineServerStack, HiOutlineShieldCheck, HiOutlineSignal, HiOutlineSpeakerWave, HiOutlineUser, HiOutlineWindow,
} from 'react-icons/hi2';
import {
    SiAmazons3, SiAmazonwebservices, SiApache, SiAstro, SiBootstrap, SiChartdotjs, SiCloudflare,
    SiCloudflareworkers, SiCloudinary, SiCplusplus, SiCss3, SiDart, SiDiscord, SiDocker, SiDoctrine, SiDotenv, SiDrizzle, SiEslint,
    SiExpo, SiExpress, SiFastapi, SiFirebase, SiFlutter, SiGithubpages, SiGltf, SiGoogle, SiGoogledrive, SiGooglefonts, SiGooglemaps, SiGooglesheets, SiHtml5, SiHuggingface, SiLefthook,
    SiJavascript, SiJquery, SiJson, SiLaravel, SiMongodb, SiMongoose, SiMysql, SiNodedotjs, SiNumpy, SiPandas,
    SiGradle, SiKotlin, SiLeaflet, SiLucide, SiMariadb, SiNextdotjs, SiNpm, SiOpenstreetmap,
    SiPhp, SiPhpmyadmin, SiPnpm, SiPostgresql, SiPrettier, SiPytest, SiPython, SiPytorch, SiReact, SiReactrouter,
    SiRender, SiResend, SiScikitlearn, SiScipy, SiSentry, SiSqlite, SiStreamlit, SiSupabase, SiSvelte, SiSymfony, SiTailwindcss, SiTelegram, SiTurso,
    SiThreedotjs, SiTypescript, SiVercel, SiVirustotal, SiVite, SiVitest, SiWebgl, SiYaml,
} from 'react-icons/si';

export interface ProjectGroup {
    title: string;
    note?: string;
    items: Array<{
        title: string;
        description?: string;
        url?: string;
        role?: string;
        groupedStack?: boolean;
        stack?: Array<{ label: string; tools: string[] }>;
    }>;
}

const technologyIcons: Record<string, IconType> = {
    HTML: SiHtml5,
    CSS: SiCss3,
    'Vanilla JavaScript': SiJavascript,
    'Node.js': SiNodedotjs,
    Express: SiExpress,
    MongoDB: SiMongodb,
    Mongoose: SiMongoose,
    'AWS S3': SiAmazons3,
    'AWS SDK': SiAmazonwebservices,
    Multer: HiOutlineArrowUpTray,
    'multer-s3': HiOutlineCloudArrowUp,
    CORS: HiOutlineGlobeAlt,
    dotenv: SiDotenv,
    'Express Rate Limit': HiOutlineClock,
    PHP: SiPhp,
    Laravel: SiLaravel,
    Blade: HiOutlineDocumentText,
    Eloquent: HiOutlineCircleStack,
    Bootstrap: SiBootstrap,
    'Custom CSS': SiCss3,
    JavaScript: SiJavascript,
    jQuery: SiJquery,
    Vite: SiVite,
    'Tailwind CSS': SiTailwindcss,
    mPDF: HiOutlineDocumentArrowDown,
    SQLite: SiSqlite,
    MySQL: SiMysql,
    Expo: SiExpo,
    React: SiReact,
    'React Native': SiReact,
    TypeScript: SiTypescript,
    'Toanchet Pay API': HiOutlineBanknotes,
    KHQR: HiOutlineQrCode,
    Gradle: SiGradle,
    Discord: SiDiscord,
    Telegram: SiTelegram,
    Resend: SiResend,
    Sentry: SiSentry,
    'Firebase Functions': SiFirebase,
    Firestore: SiFirebase,
    'Cloudflare R2': SiCloudflare,
    Astro: SiAstro,
    'Firebase Hosting': SiFirebase,
    SvelteKit: SiSvelte,
    Svelte: SiSvelte,
    'Chart.js': SiChartdotjs,
    'Cloudflare Workers': SiCloudflareworkers,
    'Cloudflare D1': HiOutlineCircleStack,
    'Drizzle ORM': SiDrizzle,
    'Better Auth': HiOutlineShieldCheck,
    'Google OAuth': SiGoogle,
    'Google Drive API': SiGoogledrive,
    'Google Sheets API': SiGooglesheets,
    Cloudinary: SiCloudinary,
    pnpm: SiPnpm,
    Vitest: SiVitest,
    Playwright: HiOutlineBeaker,
    ESLint: SiEslint,
    Prettier: SiPrettier,
    CSpell: HiOutlineLanguage,
    Lefthook: SiLefthook,
    'React Router': SiReactrouter,
    Lucide: SiLucide,
    'Server-Sent Events': HiOutlineSignal,
    'Turso/libSQL': SiTurso,
    Vercel: SiVercel,
    Slim: SiPhp,
    'PHP-DI': SiPhp,
    Monolog: HiOutlineQueueList,
    Twig: HiOutlineDocumentText,
    MariaDB: SiMariadb,
    'Doctrine ORM': SiDoctrine,
    'Doctrine DBAL': SiDoctrine,
    Apache: SiApache,
    Docker: SiDocker,
    'Docker Compose': SiDocker,
    Postfix: HiOutlineEnvelope,
    phpMyAdmin: SiPhpmyadmin,
    PHPMailer: HiOutlineEnvelope,
    Dompdf: HiOutlineDocumentArrowDown,
    'Symfony Console': SiSymfony,
    'Symfony Cache': HiOutlineServerStack,
    Leaflet: SiLeaflet,
    Kysely: HiOutlineCircleStack,
    Nodemailer: HiOutlineEnvelope,
    'Nano ID': HiOutlineCodeBracket,
    'svelte-check': SiSvelte,
    'Three.js r132': SiThreedotjs,
    WebGL: SiWebgl,
    'glTF / GLB': SiGltf,
    GLTFLoader: HiOutlineCube,
    'Browser audio': HiOutlineSpeakerWave,
    npm: SiNpm,
    serve: HiOutlineServer,
    'Headless Microsoft Edge': HiOutlineBeaker,
    'Google Fonts': SiGooglefonts,
    Flutter: SiFlutter,
    Dart: SiDart,
    Kotlin: SiKotlin,
    Supabase: SiSupabase,
    'Google Sign-In': SiGoogle,
    Turso: SiTurso,
    'Flutter Secure Storage': HiOutlineLockClosed,
    'Flutter Map': HiOutlineMap,
    OpenStreetMap: SiOpenstreetmap,
    Geolocator: HiOutlineMapPin,
    'Google Places API': SiGooglemaps,
    OpenRouteService: HiOutlineArrowsRightLeft,
    'Overpass API': HiOutlineMap,
    'FL Chart': HiOutlineChartBar,
    'Dart http': HiOutlineGlobeAlt,
    Java: FaJava,
    'Java HttpServer': HiOutlineServer,
    'Dancing Links': HiOutlineLink,
    'Bitmask Backtracking': HiOutlineCpuChip,
    'Simple Backtracking': HiOutlineArrowUturnLeft,
    Render: SiRender,
    'Next.js': SiNextdotjs,
    PostgreSQL: SiPostgresql,
    Python: SiPython,
    'Python HTTP Server': HiOutlineServer,
    requests: HiOutlineGlobeAlt,
    'Beautiful Soup': HiOutlineCodeBracket,
    cryptography: HiOutlineLockClosed,
    Rich: HiOutlineCommandLine,
    'python-nmap': HiOutlineMagnifyingGlass,
    Scapy: HiOutlineSignal,
    'GitHub Pages': SiGithubpages,
    unittest: HiOutlineBeaker,
    VirusTotal: SiVirustotal,
    NumPy: SiNumpy,
    pandas: SiPandas,
    CSV: HiOutlineDocumentText,
    'scikit-learn': SiScikitlearn,
    joblib: HiOutlineCircleStack,
    CLI: HiOutlineCommandLine,
    Streamlit: SiStreamlit,
    Matplotlib: HiOutlineChartBar,
    YAML: SiYaml,
    JSON: SiJson,
    pytest: SiPytest,
    setuptools: HiOutlineCube,
    FastAPI: SiFastapi,
    Uvicorn: HiOutlineServer,
    RapidFuzz: HiOutlineLanguage,
    PyTorch: SiPytorch,
    'Hugging Face Transformers': SiHuggingface,
    'Wav2Vec2 / XLS-R': HiOutlineMicrophone,
    SoundFile: HiOutlineSpeakerWave,
    SciPy: SiScipy,
    jiwer: HiOutlineChartBar,
    khmercut: HiOutlineLanguage,
    'C++': SiCplusplus,
    'Windows TSF': FaWindows,
    pynput: HiOutlineCommandLine,
    pystray: HiOutlineWindow,
};

const screenshotFiles = import.meta.glob<string>('../assets/projects/*.{avif,jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
    query: '?url',
});

const screenshots = new Map(Object.entries(screenshotFiles).map(([path, url]) => [
    path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')),
    url,
]));

function screenshotFor(title: string) {
    const filename = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return screenshots.get(filename);
}

export default function ProjectSlideshow({ group, id, label }: { group: ProjectGroup; id: string; label?: string }) {
    const { t } = useTranslation();
    const viewport = useRef<HTMLDivElement>(null);
    const physicalSlide = useRef(1);
    const settledSlide = useRef(1);
    const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const [activeSlide, setActiveSlide] = useState(0);
    const slideCount = group.items.length;
    const titleId = `${id}-title`;
    const viewportId = `${id}-slides`;
    const slides = slideCount > 1
        ? [group.items[slideCount - 1], ...group.items, group.items[0]]
        : group.items;

    const scrollToSlide = (index: number, behavior: ScrollBehavior = 'smooth') => {
        const element = viewport.current;
        const first = element?.firstElementChild as HTMLElement | null;
        const target = element?.children[index] as HTMLElement | undefined;
        if (element && first && target) {
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            element.scrollTo({ left: target.offsetLeft - first.offsetLeft, behavior: reducedMotion ? 'instant' : behavior });
        }
    };

    useLayoutEffect(() => {
        physicalSlide.current = slideCount > 1 ? 1 : 0;
        settledSlide.current = physicalSlide.current;
        scrollToSlide(physicalSlide.current, 'instant');
    }, [slideCount]);

    useEffect(() => {
        const element = viewport.current;
        if (!element || slideCount < 2) return;

        let width = element.clientWidth;
        const resizeObserver = new ResizeObserver(() => {
            if (element.clientWidth !== width) {
                width = element.clientWidth;
                scrollToSlide(settledSlide.current, 'instant');
            }
        });
        resizeObserver.observe(element);

        const settle = () => {
            const first = element.firstElementChild as HTMLElement | null;
            const start = element.children[settledSlide.current] as HTMLElement | undefined;
            if (!first || !start) return;

            const difference = element.scrollLeft - (start.offsetLeft - first.offsetLeft);
            const target = Math.max(0, Math.min(slideCount + 1,
                settledSlide.current + (Math.abs(difference) >= 40 ? Math.sign(difference) : 0)));
            const child = element.children[target] as HTMLElement;
            const targetLeft = child.offsetLeft - first.offsetLeft;

            if (Math.abs(element.scrollLeft - targetLeft) > 1) {
                settledSlide.current = target;
                scrollToSlide(target);
            } else if (target === 0 || target === slideCount + 1) {
                settledSlide.current = target === 0 ? slideCount : 1;
                physicalSlide.current = settledSlide.current;
                scrollToSlide(settledSlide.current, 'instant');
            } else {
                settledSlide.current = target;
            }
        };

        const onScrollEnd = () => {
            clearTimeout(settleTimer.current);
            settle();
        };
        const onScroll = () => {
            if ('onscrollend' in element) return;
            clearTimeout(settleTimer.current);
            settleTimer.current = setTimeout(settle, 180);
        };
        element.addEventListener('scrollend', onScrollEnd);
        element.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            element.removeEventListener('scrollend', onScrollEnd);
            element.removeEventListener('scroll', onScroll);
            resizeObserver.disconnect();
            clearTimeout(settleTimer.current);
        };
    }, [slideCount]);

    const handleScroll = () => {
        const element = viewport.current;
        const first = element?.firstElementChild as HTMLElement | null;
        if (!element || !first || !slideCount) return;

        const nearest = Array.from(element.children).reduce((best, child, index) => {
            const distance = Math.abs((child as HTMLElement).offsetLeft - first.offsetLeft - element.scrollLeft);
            return distance < best.distance ? { index, distance } : best;
        }, { index: 0, distance: Infinity });
        physicalSlide.current = nearest.index;
        setActiveSlide(slideCount > 1 ? (nearest.index - 1 + slideCount) % slideCount : 0);

    };

    const moveSlide = (direction: number) => {
        if (slideCount > 1) {
            scrollToSlide(Math.max(0, Math.min(slideCount + 1, physicalSlide.current + direction)));
        }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.target !== event.currentTarget) return;
        const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (!direction) return;
        event.preventDefault();
        moveSlide(direction);
    };

    return (
        <section className='portfolio-section projects-group-section' id={id} aria-labelledby={titleId}>
            <div className='projects-group-header reveal-init'>
                <div className='projects-group-heading'>
                    {label && <span className='section-tag'>{label}</span>}
                    <h2 id={titleId} className='section-title'>{group.title}</h2>
                    <div className='section-divider' />
                </div>
                {slideCount > 1 && (
                    <div className='projects-slide-controls'>
                        <button type='button' aria-label={t('projects.previousProject')} aria-controls={viewportId} onClick={() => moveSlide(-1)}>
                            <HiChevronLeft aria-hidden='true' />
                        </button>
                        <span className='projects-slide-position' role='status'>
                            {t('projects.slidePosition', { current: activeSlide + 1, total: slideCount })}
                        </span>
                        <button type='button' aria-label={t('projects.nextProject')} aria-controls={viewportId} onClick={() => moveSlide(1)}>
                            <HiChevronRight aria-hidden='true' />
                        </button>
                    </div>
                )}
            </div>
            {group.note && <p className='projects-group-note reveal-init'>{group.note}</p>}
            <div
                id={viewportId}
                ref={viewport}
                className='projects-slides reveal-init stagger-1'
                role='group'
                aria-labelledby={titleId}
                tabIndex={slideCount > 1 ? 0 : undefined}
                onKeyDown={handleKeyDown}
                onScroll={handleScroll}
            >
                {slides.map((project, position) => {
                    const index = slideCount > 1 ? (position - 1 + slideCount) % slideCount : 0;
                    const screenshot = screenshotFor(project.title);
                    const stack = project.stack ?? [];
                    const stackGroups = project.groupedStack ? stack : [{ label: '', tools: stack.flatMap(group => group.tools) }];
                    const isActive = index === activeSlide && (slideCount === 1 || (position > 0 && position <= slideCount));

                    return (
                        <article
                            key={`${position}-${project.title}`}
                            className={`project-card${isActive ? ' project-card--active' : ''}`}
                            aria-hidden={!isActive}
                            onClick={!isActive ? () => scrollToSlide(position) : undefined}
                        >
                            {screenshot && (
                                <div className='project-card-media'>
                                    <img src={screenshot} alt='' loading='lazy' decoding='async' draggable={false} />
                                </div>
                            )}
                            <div className='project-card-copy'>
                                <h3 className='project-card-title'>
                                    {project.url && isActive ? (
                                        <a href={project.url}>{project.title}<HiOutlineArrowUpRight aria-hidden='true' /></a>
                                    ) : project.title}
                                </h3>
                                {project.description && <p className='project-card-desc'>{project.description}</p>}
                                {project.role && (
                                    <dl className='project-card-role'>
                                        <dt>{t('projects.roleLabel')}</dt>
                                        <dd><HiOutlineUser aria-hidden='true' />{project.role}</dd>
                                    </dl>
                                )}
                                {stack.length > 0 && (
                                    <div className='project-card-stack' role='region' tabIndex={isActive ? 0 : undefined} aria-label={t('projects.stackLabel')}>
                                        <h4 className='project-card-stack-title'>{t('projects.stackLabel')}</h4>
                                        {stackGroups.map(({ label, tools }) => (
                                            <div key={label} className='project-card-stack-group'>
                                                {label && <h5>{label}</h5>}
                                                <ul className='project-card-tools'>
                                                    {tools.map(tool => {
                                                        const name = tool.replace(/(?: (?:\d[\d.+]*|\([^)]*\)))+$/, '');
                                                        const Icon = technologyIcons[name] ?? HiOutlineCodeBracket;
                                                        return <li key={tool}><Icon aria-hidden='true' />{tool}</li>;
                                                    })}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
