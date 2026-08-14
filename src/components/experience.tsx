import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './experience.css'
import { HiBriefcase, HiCalendar, HiChevronDown } from 'react-icons/hi2'

interface ExperienceCardProps {
    company: string;
    title: string;
    description: string;
    period: string;
}

const ExperienceCard = ({ company, title, description, period, isExpanded, onToggle, cardIndex }: ExperienceCardProps & { isExpanded: boolean; onToggle: () => void; cardIndex: number }) => {
    const { t } = useTranslation();

    return (
        <div className={`experience-card experience-card-${cardIndex} ${isExpanded ? 'expanded' : ''}`}>
            <div className='experience-header' onClick={onToggle} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onToggle(); }}>
                <div className='experience-icon-badge'>
                    <HiBriefcase />
                </div>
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
    );
};

function Experience() {
    const { t } = useTranslation();
    const [expandedCard, setExpandedCard] = useState<number | null>(0); // first open by default for rich feel

    const experiences = t('experience.items', { returnObjects: true }) as Array<{
        company: string;
        title: string;
        description: string;
        period: string;
    }>;

    const handleToggle = (index: number) => {
        setExpandedCard(expandedCard === index ? null : index);
    };

    return (
        <section className='experience-container' id="experience">
            <div className='section-heading-wrapper reveal-init'>
                <span className='section-tag'>Career</span>
                <h2 className='section-title'>{t('experience.title')}</h2>
                <div className='section-divider' />
            </div>
            <div className='experience-cards-container reveal-init'>
                {experiences.map((exp, index) => (
                    <ExperienceCard
                        key={index}
                        {...exp}
                        isExpanded={expandedCard === index}
                        onToggle={() => handleToggle(index)}
                        cardIndex={index}
                    />
                ))}
            </div>
        </section>
    )
}

export default Experience
