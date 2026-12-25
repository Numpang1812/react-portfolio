import './education.css'
import { useTranslation } from 'react-i18next'
import { HiAcademicCap, HiCalendar } from 'react-icons/hi2'

function Education() {
    const { t } = useTranslation();

    const education = t('education.items', { returnObjects: true }) as Array<{
        institution: string;
        degree: string;
        period: string;
        description: string;
    }>;

    return (
        <section className='portfolio-section education-container' id="education" aria-labelledby='education-title'>
            <div className='section-heading-wrapper reveal-init'>
                <span className='section-tag'>Background</span>
                <h2 className='section-title' id='education-title'>{t('education.title')}</h2>
                <div className='section-divider' />
            </div>
            <div className='education-cards-container'>
                {education.map((edu, index) => (
                    <div key={index} className={`education-card reveal-init stagger-${index + 1}`}>
                        <div className='education-header'>
                            <div className='education-icon-badge'>
                                <HiAcademicCap />
                            </div>
                            <div className='education-title'>
                                <div className='education-topline'>
                                    <h3>{edu.institution}</h3>
                                    <span className='education-period'>
                                        <HiCalendar className="period-icon" />
                                        {edu.period}
                                    </span>
                                </div>
                                <small>{edu.degree}</small>
                            </div>
                        </div>
                        <p className="education-desc">{edu.description}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Education
