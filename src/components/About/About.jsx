
import { useTranslation } from 'react-i18next'
import './About.css'

import aboutCharacter from "../../assets/about-character.png";
import naturePhoto from "../../assets/about-me-nature.png";
import sunsetPhoto from "../../assets/about-me-sunset.png";
import cupcakePhoto from "../../assets/about-me.cupcake.png";
import browniePhoto from "../../assets/about-me-brownie.png";
import bronxTale from "../../assets/about-mebronx-tale.png";
import officePhoto from "../../assets/about-me-office.png";
import coralinePhoto from "../../assets/about-me.coraline.png";

function About({ onClose }) {
  const { t } = useTranslation()

  return (
    <div className="about-window">
      <header className="about-header">
        <span>{t('about.header')}</span>

        <button
          className="about-close"
          onClick={onClose}
          aria-label={t('about.close')}
        >
          X
        </button>
      </header>

      <div className="about-scrapbook">

        {/* PROFILE */}
        <aside className="about-side">
          <div className="about-avatar-frame">
            <img
              className="about-portrait"
              src={aboutCharacter}
              alt={t('about.portraitAlt')}
            />
          </div>

          <h2 className="about-name">Mashair Jafar</h2>

          <p className="about-role">
            {t('about.role')}
          </p>
        </aside>

        <main className="about-main">

          {/* INTRODUCTION */}
          <section className="scrap-card intro-card">
            <h3>{t('about.introTitle')}</h3>

            <div className="intro-content">
              <p className="intro-greeting">
                {t('about.greeting')}
              </p>

              <p>{t('about.intro1')}</p>

              <p>{t('about.intro2')}</p>

              <p>{t('about.intro3')}</p>
            </div>
          </section>

          {/* TECHNICAL INTERESTS */}
          <section className="scrap-card">
            <h3>{t('about.interestsTitle')}</h3>

            <div className="interest-list">
              {t('about.interests', { returnObjects: true }).map((interest, index) => (
                <span key={index}>⌘ {interest}</span>
              ))}
            </div>
          </section>

          {/* PERSONAL INTERESTS */}
          <section className="scrap-card personal-card">
            <h3>{t('about.personalTitle')}</h3>

            <p className="section-description">
              {t('about.personalDescription')}
            </p>

            <div className="personal-photo-row">
              <figure className="small-photo">
                <img src={cupcakePhoto} alt={t('about.photoAlt.cupcakes')} />
                <figcaption>{t('about.baking')}</figcaption>
              </figure>

              <figure className="small-photo">
                <img src={browniePhoto} alt={t('about.photoAlt.brownies')} />
                <figcaption>{t('about.sweetTreats')}</figcaption>
              </figure>

              <figure className="small-photo">
                <img src={naturePhoto} alt={t('about.photoAlt.nature')} />
                <figcaption>{t('about.nature')}</figcaption>
              </figure>

              <figure className="small-photo">
                <img src={sunsetPhoto} alt={t('about.photoAlt.sunset')} />
                <figcaption>{t('about.photography')}</figcaption>
              </figure>
            </div>

            <p className="personal-note">
              {t('about.personalNote')}
            </p>
          </section>

          {/* FAVOURITE MOVIES */}
          <section className="scrap-card movie-card">
            <h3>{t('about.favouritesTitle')}</h3>

            <div className="movie-collage">
              <figure>
                <img src={bronxTale} alt="A Bronx Tale" />
                <figcaption>A Bronx Tale</figcaption>
              </figure>

              <figure>
                <img src={officePhoto} alt="The Office" />
                <figcaption>The Office</figcaption>
              </figure>

              <figure>
                <img src={coralinePhoto} alt="Coraline" />
                <figcaption>Coraline</figcaption>
              </figure>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default About
