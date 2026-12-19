
import { useTranslation } from 'react-i18next'
import './Skills.css'

const skills = [
  'React',
  'JavaScript',
  'Python',
  'HTML5',
  'CSS3',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MySQL',
  'Docker',
  'Kubernetes',
  'Git',
]

const rings = [
  { radius: 90 },
  { radius: 135 },
  { radius: 180 },
]

const skillGroups = [
  {
    key: 'frontend',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'Vite'],
  },
  {
    key: 'backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MySQL', 'JSON'],
  },
  {
    key: 'tools',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Figma',
      'Canva',
      'Postman',
      'REST Client',
      'Software Testing',
    ],
  },
  {
    key: 'cloud',
    skills: [
      'Microsoft Azure',
      'Neon',
      'Docker',
      'Kubernetes',
      'OpenShift',
      'Linux',
      'Rahti',
      'Render',
    ],
  },
]

function Skills({ onClose }) {
  const { t } = useTranslation()

  return (
    <section className="skills-window">
      <header className="skills-header">
        <h2>{t('skills.header')}</h2>

        <button
          className="skills-close"
          onClick={onClose}
          aria-label={t('skills.close')}
        >
          X
        </button>
      </header>

      <div className="skills-content">
        <p className="skills-eyebrow">{t('skills.toolbox')}</p>

        <h3 className="skills-title">
          {t('skills.subtitle')}
        </h3>

        <p className="skills-description">⋆˚꩜｡</p>

        <div className="skills-stage">
          {rings.map((ring, index) => (
            <div
              key={index}
              className={`skills-orbit orbit-${index + 1}`}
              style={{
                width: `${ring.radius * 2}px`,
                height: `${ring.radius * 2}px`,
              }}
            />
          ))}

          <div className="skills-center">
            <span className="skills-center-icon">&lt;/&gt;</span>
            <strong>MY</strong>
            <strong>SKILLS</strong>
            <span className="skills-center-heart">♡</span>
          </div>

          {skills.map((skill, index) => {
            const ringIndex = index % 3
            const ring = rings[ringIndex]
            const position = Math.floor(index / 3)
            const angle = position * 90 + ringIndex * 25

            return (
              <div
                className="skill-orbit-item"
                key={skill}
                style={{
                  '--angle': `${angle}deg`,
                  '--radius': `${ring.radius}px`,
                }}
              >
                <span className="skill-pill">{skill}</span>
              </div>
            )
          })}
        </div>

        <p className="skills-footer">
          <span className="skills-live-dot" />
          {t('skills.footer')}
        </p>

        <div className="skills-extra">
          <h3 className="skills-extra-title">
            {t('skills.more')}
          </h3>

          <div className="skills-groups">
            {skillGroups.map((group) => (
              <div className="skills-group" key={group.key}>
                <h4>{t(`skills.groups.${group.key}`)}</h4>

                <div className="skills-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
