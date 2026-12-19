
import { useTranslation } from 'react-i18next'
import './Contact.css'

function Contact({ onClose }) {
  const { t } = useTranslation()

  return (
    <div className="contact-window">
      <div className="contact-header">
        <h2>{t('contact.header')}</h2>

        <button
          className="contact-close"
          onClick={onClose}
          aria-label={t('contact.close')}
        >
          X
        </button>
      </div>

      <div className="contact-content">
        <p className="contact-intro">
          {t('contact.intro')}
        </p>

        <div className="contact-links">
          <a href="mailto:mashairjafer3@gmail.com">
            📧 {t('contact.email')}
          </a>

          <a href="tel:+358469392795">
            📱 {t('contact.call')}
          </a>

          <a
            href="https://wa.me/358469392795"
            target="_blank"
            rel="noreferrer"
          >
            💬 {t('contact.whatsapp')}
          </a>

          <a
            href="https://github.com/Mishomoon"
            target="_blank"
            rel="noreferrer"
          >
            💻 GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/mashair-jafer-9097232aa/"
            target="_blank"
            rel="noreferrer"
          >
            💼 LinkedIn
          </a>
        </div>

        <p className="contact-footer">
          {t('contact.footer')}
        </p>
      </div>
    </div>
  )
}

export default Contact
