import { useRef, useState, type KeyboardEvent } from 'react';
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
    'ACLEDA ToanchetPayment': HiOutlineBanknotes,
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

export default function ProjectSlideshow({ group, id }: { group: ProjectGroup; id: string }) {
    const { t } = useTranslation();
    const viewport = useRef<HTMLDivElement>(null);
    const [activeSlide, setActiveSlide] = useState(0);
    const slideCount = group.items.length;
    const viewportId = `${id}-slides`;

    const goToSlide = (index: number) => {
        const slides = viewport.current;
        if (!slides || index < 0 || index >= slideCount) return;

        slides.scrollTo({ left: index * slides.clientWidth });
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.target !== event.currentTarget) return;

        const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
        if (!direction) return;

        event.preventDefault();
        goToSlide(activeSlide + direction);
    };

    return (
        <section className='reveal-init' aria-labelledby={id}>
            <div className='projects-group-header'>
                <h3 id={id} className='projects-group-title'>{group.title}</h3>
                {slideCount > 1 && (
                    <div className='projects-slide-controls'>
                        <button
                            type='button'
                            aria-label={t('projects.previousProject')}
                            aria-controls={viewportId}
                            aria-disabled={activeSlide === 0}
                            onClick={() => goToSlide(activeSlide - 1)}
                        >
                            <HiChevronLeft aria-hidden='true' />
                        </button>
                        <span className='projects-slide-position' role='status'>
                            {t('projects.slidePosition', { current: activeSlide + 1, total: slideCount })}
                        </span>
                        <button
                            type='button'
                            aria-label={t('projects.nextProject')}
                            aria-controls={viewportId}
                            aria-disabled={activeSlide === slideCount - 1}
                            onClick={() => goToSlide(activeSlide + 1)}
                        >
                            <HiChevronRight aria-hidden='true' />
                        </button>
                    </div>
                )}
            </div>
            {group.note && <p className='projects-group-note'>{group.note}</p>}
            <div
                id={viewportId}
                className='projects-slides'
                ref={viewport}
                role='group'
                aria-labelledby={id}
                tabIndex={slideCount > 1 ? 0 : undefined}
                onKeyDown={handleKeyDown}
                onScroll={event => {
                    const { scrollLeft, clientWidth } = event.currentTarget;
                    if (!clientWidth) return;

                    setActiveSlide(Math.max(0, Math.min(slideCount - 1, Math.round(scrollLeft / clientWidth))));
                }}
            >
                {group.items.map((project, index) => {
                    const screenshot = screenshotFor(project.title);
                    const Card = project.url ? 'a' : 'article';
                    const stack = project.stack ?? [];
                    const stackGroups = project.groupedStack ? stack : [{ label: '', tools: stack.flatMap(group => group.tools) }];

                    return (
                        <Card
                            key={project.title}
                            className={screenshot ? 'project-card project-card--with-image' : 'project-card'}
                            href={project.url}
                            tabIndex={project.url && index !== activeSlide ? -1 : undefined}
                        >
                            {screenshot && (
                                <div className='project-card-media'>
                                    <img src={screenshot} alt='' loading='lazy' decoding='async' draggable={false} />
                                </div>
                            )}
                            <div className='project-card-copy'>
                                <h4 className='project-card-title'>
                                    {project.title}
                                    {project.url && <HiOutlineArrowUpRight aria-hidden='true' />}
                                </h4>
                                {project.description && <p className='project-card-desc'>{project.description}</p>}
                                        {project.role && (
                                            <dl className='project-card-role'>
                                                <dt>{t('projects.roleLabel')}</dt>
                                                <dd><HiOutlineUser aria-hidden='true' />{project.role}</dd>
                                            </dl>
                                        )}
                                        {stack.length > 0 && (
                                            <div className='project-card-stack'>
                                                <h5 className='project-card-stack-title'>{t('projects.stackLabel')}</h5>
                                                {stackGroups.map(({ label, tools }) => (
                                                    <div key={label} className='project-card-stack-group'>
                                                        {label && <h6>{label}</h6>}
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
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
