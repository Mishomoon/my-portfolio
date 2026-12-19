
import { useTranslation } from 'react-i18next'
import './Projects.css'

function Projects({ onClose }) {
  const { t } = useTranslation()

  return (
    <div className="projects-window">
      <div className="projects-header">
        <h2>{t('projects.header')}</h2>

        <button
          className="projects-close"
          onClick={onClose}
          aria-label={t('projects.close')}
        >
          X
        </button>
      </div>

      <div className="projects-content">
        {/* RIO CINEMA */}
        <section className="project-item">
          <h3>{t('projects.rio.title')}</h3>

          <p className="projects-subtitle">
            {t('projects.rio.subtitle')}
          </p>

          <p>{t('projects.rio.description')}</p>

          <h4>{t('projects.keyFeatures')}</h4>
          <ul>
            {t('projects.rio.features', { returnObjects: true }).map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <h4>{t('projects.technologies')}</h4>
          <div className="skill-list">
            {[
              'React', 'JavaScript', 'HTML', 'CSS', 'Node.js',
              'Express.js', 'PostgreSQL', 'Neon', 'Stripe',
              'TMDB API', 'Microsoft Azure', 'Git & GitHub', 'Figma'
            ].map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <p className="projects-note">
            {t('projects.rio.note')}
          </p>

          <div className="projects-links">
            <a
              href="https://rio-theater-frontend-aqg4hmbje5b4bagb.switzerlandnorth-01.azurewebsites.net/"
              target="_blank"
              rel="noreferrer"
            >
              🌐 {t('projects.liveDemo')}
            </a>

            <a
              href="https://github.com/trandiem-cmd/movie-theater-management-system"
              target="_blank"
              rel="noreferrer"
            >
              💻 {t('projects.github')}
            </a>
          </div>
        </section>

        <div className="project-divider">✦ ───────── ✦</div>

        {/* GFE */}
        <section className="project-item">
          <h3>{t('projects.gfe.title')}</h3>

          <p className="projects-subtitle">
            {t('projects.gfe.subtitle')}
          </p>

          <p>{t('projects.gfe.description')}</p>

          <h4>{t('projects.features')}</h4>
          <ul>
            {t('projects.gfe.features', { returnObjects: true }).map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>

          <h4>{t('projects.technologies')}</h4>
          <div className="skill-list">
            {[
              'HTML', 'CSS', 'JavaScript', 'Node.js',
              'Express.js', 'PostgreSQL', 'Render'
            ].map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <p className="projects-note">
            {t('projects.gfe.note')}
          </p>

          <div className="projects-links">
            <a
              href="https://gfe-project-frontend3.onrender.com/"
              target="_blank"
              rel="noreferrer"
            >
              🌐 {t('projects.liveDemo')}
            </a>

            <a
              href="https://github.com/trandiem-cmd/GFE-Project"
              target="_blank"
              rel="noreferrer"
            >
              💻 {t('projects.github')}
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Projects
