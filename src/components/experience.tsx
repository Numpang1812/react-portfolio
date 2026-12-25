import { useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './experience.css'
import { HiBriefcase, HiCalendar, HiChevronDown, HiMicrophone, HiTrophy, HiUserGroup } from 'react-icons/hi2'

type ExperienceCategory = 'professional' | 'side' | 'voluntary';
type CareerCategory = Exclude<ExperienceCategory, 'voluntary'>;
type AchievementGroup = 'hosting' | 'competitions' | 'volunteering';

interface ExperienceItem {
    category?: ExperienceCategory;
    icon?: 'microphone' | 'trophy';
    highlight?: boolean;
    achievementGroup?: AchievementGroup;
    company: string;
    title: string;
    description: string;
    period: string;
}

interface ExperienceCardProps extends Omit<ExperienceItem, 'category' | 'highlight' | 'achievementGroup'> {
    isExpanded: boolean;
    onToggle: () => void;
    cardIndex: number;
}

const ExperienceCard = ({ company, title, description, period, icon, isExpanded, onToggle, cardIndex }: ExperienceCardProps) => {
    const { t } = useTranslation();
    const Icon = icon === 'microphone' ? HiMicrophone : icon === 'trophy' ? HiTrophy : HiBriefcase;

    return (
        <div className={`experience-timeline-item experience-card-${cardIndex}`}>
            <div className='experience-timeline-marker' aria-hidden="true">
                <Icon />
            </div>
            <div className={`experience-card ${isExpanded ? 'expanded' : ''}`}>
                <div className='experience-header' onClick={onToggle} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onToggle(); }}>
                    <div className='experience-title'>
                        <div className='experience-topline'>
                            <h3>{company}</h3>
                            <span className='experience-period'>
                                <HiCalendar className="period-icon" />
                                {period}
                            </span>
                        </div>
                        <small>{title}</small>
                    </div>
                    <button
                        className="toggle-chevron-btn"
                        aria-label={isExpanded ? t('experience.hideDescription') : t('experience.showDescription')}
                        title={isExpanded ? t('experience.hideDescription') : t('experience.showDescription')}
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggle();
                        }}
                    >
                        <HiChevronDown className={`chevron-icon ${isExpanded ? 'rotated' : ''}`} />
                    </button>
                </div>

                <div className={`experience-body ${isExpanded ? 'open' : ''}`}>
                    <div className="experience-body-inner">
                        <p className="experience-desc">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

function Experience() {
    const { t } = useTranslation();
    const [activeCategory, setActiveCategory] = useState<ExperienceCategory>('professional');
    const [expandedCards, setExpandedCards] = useState<Record<CareerCategory, number | null>>({
        professional: 0, // first open by default for rich feel
        side: 0,
    });

    const experiences = t('experience.items', { returnObjects: true }) as ExperienceItem[];
    const categories = t('experience.categories', { returnObjects: true }) as Record<ExperienceCategory, string>;

    const groupedExperiences: Record<ExperienceCategory, ExperienceItem[]> = {
        professional: experiences.filter((exp) => (exp.category ?? 'professional') === 'professional'),
        side: experiences.filter((exp) => exp.category === 'side'),
        voluntary: experiences.filter((exp) => exp.category === 'voluntary'),
    };

    const categoryKeys: ExperienceCategory[] = ['professional', 'side', 'voluntary'];
    const achievementGroups: AchievementGroup[] = ['hosting', 'competitions', 'volunteering'];
    const achievementIcons = { hosting: HiMicrophone, competitions: HiTrophy, volunteering: HiUserGroup };
    const selectedCategory = groupedExperiences[activeCategory].length > 0
        ? activeCategory
        : (categoryKeys[0] ?? 'professional');

    const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const index = categoryKeys.indexOf(selectedCategory);
        if (index === -1) return;

        let nextIndex = index;
        if (event.key === 'ArrowRight') {
            nextIndex = (index + 1) % categoryKeys.length;
        } else if (event.key === 'ArrowLeft') {
            nextIndex = (index - 1 + categoryKeys.length) % categoryKeys.length;
        } else if (event.key === 'Home') {
            nextIndex = 0;
        } else if (event.key === 'End') {
            nextIndex = categoryKeys.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        const nextCategory = categoryKeys[nextIndex];
        setActiveCategory(nextCategory);
        document.getElementById(`experience-tab-${nextCategory}`)?.focus();
    };

    const handleToggle = (category: CareerCategory, index: number) => {
        setExpandedCards((prev) => ({
            ...prev,
            [category]: prev[category] === index ? null : index,
        }));
    };

    return (
        <section className='portfolio-section experience-container' id="experience" aria-labelledby='experience-title'>
            <div className='section-heading-wrapper reveal-init'>
                <span className='section-tag'>Career</span>
                <h2 className='section-title' id='experience-title'>{t('experience.title')}</h2>
                <div className='section-divider' />
            </div>

            <div
                className='projects-tabs reveal-init'
                role='tablist'
                aria-label={t('experience.title')}
                onKeyDown={handleTabKeyDown}
            >
                {categoryKeys.map((key) => {
                    const isActive = key === selectedCategory;
                    return (
                        <button
                            key={key}
                            id={`experience-tab-${key}`}
                            type='button'
                            role='tab'
                            className={`projects-tab ${isActive ? 'active' : ''}`}
                            aria-selected={isActive}
                            aria-controls={`experience-panel-${key}`}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => setActiveCategory(key)}
                        >
                            <span>{categories[key]}</span>
                            <span className='projects-tab-count'>{groupedExperiences[key].length}</span>
                        </button>
                    );
                })}
            </div>

            <div className='reveal-init'>
                {categoryKeys.map((key) => {
                    const isActive = key === selectedCategory;
                    if (key === 'voluntary') {
                        return (
                            <div key={key} id='experience-panel-voluntary' role='tabpanel' aria-labelledby='experience-tab-voluntary' hidden={!isActive}>
                                {groupedExperiences.voluntary.length === 0 ? (
                                    <p className='experience-empty'>{t('experience.empty')}</p>
                                ) : (
                                    <div className='achievement-groups'>
                                        {achievementGroups.map(group => {
                                            const items = groupedExperiences.voluntary.filter(item => item.achievementGroup === group);
                                            const orderedItems = [...items.filter(item => item.highlight), ...items.filter(item => !item.highlight)];
                                            const Icon = achievementIcons[group];
                                            return (
                                                <section className='achievement-group' key={group} aria-labelledby={`achievement-${group}`}>
                                                    <h3 id={`achievement-${group}`}>
                                                        <Icon aria-hidden='true' />
                                                        {t(`experience.achievementGroups.${group}`)}
                                                    </h3>
                                                    <ul className='achievement-list'>
                                                        {orderedItems.map(item => (
                                                            <Achievement key={`${item.company}-${item.period}`} item={item} />
                                                        ))}
                                                    </ul>
                                                </section>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    }
                    return (
                        <div
                            key={key}
                            id={`experience-panel-${key}`}
                            role='tabpanel'
                            aria-labelledby={`experience-tab-${key}`}
                            hidden={!isActive}
                            className={`experience-cards-container ${groupedExperiences[key].length > 0 ? 'experience-timeline' : ''}`}
                        >
                            {groupedExperiences[key].length === 0 ? (
                                <p className="experience-empty">{t('experience.empty')}</p>
                            ) : groupedExperiences[key].map((exp, index) => (
                                <ExperienceCard
                                    key={`${key}-${exp.company}-${exp.period}`}
                                    {...exp}
                                    isExpanded={expandedCards[key] === index}
                                    onToggle={() => handleToggle(key, index)}
                                    cardIndex={index}
                                />
                            ))}
                        </div>
                    );
                })}
            </div>
        </section>
    )
}

function Achievement({ item }: { item: ExperienceItem }) {
    return (
        <li>
            <details className='achievement-item'>
                <summary>
                    <span className='achievement-copy'>
                        <span className='achievement-title'>{item.title}</span>
                        <span className='achievement-company'>{item.company}</span>
                    </span>
                    <span className='achievement-period'>{item.period}</span>
                    <HiChevronDown className='achievement-chevron' aria-hidden='true' />
                </summary>
                <p>{item.description}</p>
            </details>
        </li>
    );
}

export default Experience
