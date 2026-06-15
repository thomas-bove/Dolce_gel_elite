import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, Clock } from 'lucide-react';
import classNames from 'classnames';
import hero from '@/assets/hero-pastry.jpg';
import about from '@/assets/about-laboratory.jpg';
import { BrandWordmark } from '@/components/branding/BrandWordmark';
import { FeaturedProductsBanner } from '@/components/FeaturedProductsBanner';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { Reveal } from '@/components/animations/Reveal';
import { featuredProductsBannerItems } from '@/data/featuredProductsBanner';
import { categories, cakes, flavours, reviews } from '@/lib/content';
import { useTranslation } from 'react-i18next';
import styles from './HomeSite.module.scss';

function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

export function HomeSite() {
  const { t } = useTranslation();
  useDocumentTitle(t('site.home.documentTitle'));
  return (
    <SiteLayout>
      <Hero />
      <section className={styles.bannerSection}>
        <FeaturedProductsBanner items={featuredProductsBannerItems} />
      </section>
      <Categories />
      <AboutPreview />
      <Featured />
      <Cakes />
      <Flavours />
      <ReviewsBlock />
      <LocationBlock />
    </SiteLayout>
  );
}

function Hero() {
  const { t } = useTranslation();
  const [y, setY] = useState(0);
  useEffect(() => {
    const onS = () => setY(window.scrollY);
    window.addEventListener('scroll', onS, { passive: true });
    return () => window.removeEventListener('scroll', onS);
  }, []);

  return (
    <section className={styles.hero}>
      <div
        className={styles.heroBg}
        style={{ transform: `translateY(${y * 0.25}px) scale(1.08)` }}
      >
        <img
          src={hero}
          alt={t('site.home.hero.imgAlt')}
          className={styles.heroBgImg}
        />
        <div className={styles.heroBgGrad} />
      </div>
      <div className={styles.heroContent}>
        <div className={styles.heroSpacer} />
        <div className={styles.heroInner}>
          <Reveal>
            <span className={styles.heroEyebrow}>
              {t('site.home.hero.eyebrow')}
            </span>
          </Reveal>
          <Reveal delay={150}>
            <h1 className={styles.heroH1}>
              <BrandWordmark variant="onDark" size="hero" />
            </h1>
          </Reveal>
          <Reveal delay={300}>
            <p className={styles.heroBody}>{t('site.home.hero.body')}</p>
          </Reveal>
          <Reveal delay={450}>
            <div className={styles.heroCtas}>
              <Link to="/dolce" className={styles.heroCtaPrimary}>
                {t('site.home.hero.ctaProducts')}
                <ArrowRight size={14} className={styles.heroCtaIcon} />
              </Link>
              <Link to="/contatti" className={styles.heroCtaSecondary}>
                {t('site.home.hero.ctaContact')}
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
      <div className={styles.heroScroll}>{t('site.home.hero.scroll')}</div>
    </section>
  );
}

function Categories() {
  const { t } = useTranslation();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className={styles.categoriesSection}>
      <div className={styles.categoriesInner}>
        <Reveal>
          <div className={styles.categoriesHeader}>
            <div>
              <span className={styles.categoriesEyebrow}>
                {t('site.home.intro.eyebrow')}
              </span>
              <h2 className={styles.categoriesHeading}>
                {t('site.home.intro.heading1')}
                <br />
                {t('site.home.intro.heading2')}
              </h2>
            </div>
            <p className={styles.categoriesBody}>{t('site.home.intro.body')}</p>
          </div>
        </Reveal>
        <div
          className={styles.categoriesGrid}
          onMouseLeave={() => setActive(null)}
        >
          {categories.map((c, i) => {
            const dim = active !== null && active !== i;
            const target =
              c.slug === 'catering'
                ? '/catering'
                : c.slug === 'torte'
                  ? '/dolce/torte'
                  : `/${c.slug}`;
            return (
              <Reveal key={c.slug} delay={i * 100}>
                <Link
                  to={target}
                  onMouseEnter={() => setActive(i)}
                  className={classNames(styles.categoryCard, {
                    [styles['categoryCard--dim']]: dim,
                  })}
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    className={styles.categoryCardImg}
                  />
                  <div className={styles.categoryCardGrad} />
                  <div className={styles.categoryCardBody}>
                    <div className={styles.categoryCardNum}>0{i + 1}</div>
                    <h3 className={styles.categoryCardTitle}>{c.title}</h3>
                    <p className={styles.categoryCardDesc}>{c.desc}</p>
                    <div className={styles.categoryCardCta}>
                      {t('site.home.intro.cta')}
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  const { t } = useTranslation();
  return (
    <section className={styles.aboutSection}>
      <div className={styles.aboutInner}>
        <Reveal>
          <div className={styles.aboutImg}>
            <img src={about} alt={t('site.home.about.imgAlt')} loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className={styles.aboutText}>
            <span className={styles.aboutEyebrow}>
              {t('site.home.about.eyebrow')}
            </span>
            <h2 className={styles.aboutHeading}>
              {t('site.home.about.heading1')}
              <br />
              <em>{t('site.home.about.heading2')}</em>
            </h2>
            <p className={styles.aboutBody}>{t('site.home.about.body')}</p>
            <p className={styles.aboutSub}>{t('site.home.about.sub')}</p>
            <Link to="/chi-siamo" className={styles.aboutCta}>
              {t('site.home.about.cta')}
              <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Featured() {
  const { t } = useTranslation();
  return (
    <section className={styles.featuredSection}>
      <div className={styles.featuredInner}>
        <Reveal>
          <div className={styles.featuredHeader}>
            <span className={styles.featuredEyebrow}>
              {t('site.home.cakes.eyebrow')}
            </span>
            <h2 className={styles.featuredHeading}>
              {t('site.home.cakes.heading')}
            </h2>
          </div>
        </Reveal>
        <div className={styles.featuredGrid}>
          <Reveal className={styles.featuredCell8}>
            <FeatureCard
              img={cakes[1].img}
              title={t('site.home.cakes.items.fondente.name')}
              desc={t('site.home.cakes.items.fondente.desc')}
              ratio="ratio43"
            />
          </Reveal>
          <Reveal delay={100} className={styles.featuredCell4}>
            <FeatureCard
              img={cakes[0].img}
              title={t('site.home.cakes.items.ametista.name')}
              desc={t('site.home.cakes.items.ametista.desc')}
              ratio="ratio34"
            />
          </Reveal>
          <Reveal delay={150} className={styles.featuredCell6}>
            <FeatureCard
              img={cakes[2].img}
              title={t('site.home.cakes.items.tiramira.name')}
              desc={t('site.home.cakes.items.tiramira.desc')}
              ratio="ratio34"
            />
          </Reveal>
          <Reveal delay={200} className={styles.featuredCell6}>
            <FeatureCard
              img={flavours[0].img}
              title={t('site.home.cakes.items.pistacchio.name')}
              desc={t('site.home.cakes.items.pistacchio.desc')}
              ratio="ratio34"
            />
          </Reveal>
          <Reveal delay={250} className={styles.featuredCell6}>
            <FeatureCard
              img={flavours[5].img}
              title={t('site.home.cakes.items.fruttiDiBosco.name')}
              desc={t('site.home.cakes.items.fruttiDiBosco.desc')}
              ratio="ratio34"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  img,
  title,
  desc,
  ratio,
}: {
  img: string;
  title: string;
  desc: string;
  ratio: 'ratio43' | 'ratio34';
}) {
  return (
    <div className={styles.featureCard}>
      <div
        className={classNames(
          styles.featureCardImgWrap,
          styles[`featureCardImgWrap--${ratio}`],
        )}
      >
        <img src={img} alt={title} loading="lazy" />
      </div>
      <div className={styles.featureCardMeta}>
        <h3 className={styles.featureCardTitle}>{title}</h3>
        <p className={styles.featureCardDesc}>{desc}</p>
      </div>
    </div>
  );
}

function Cakes() {
  const { t } = useTranslation();
  return (
    <section className={styles.cakesSection}>
      <div className={styles.cakesInner}>
        <Reveal>
          <div className={styles.cakesHeader}>
            <div>
              <span className={styles.cakesEyebrow}>
                {t('site.home.cakes.sectionTitle')}
              </span>
              <h2 className={styles.cakesHeading}>
                {t('site.home.cakes.sectionSub')}
              </h2>
            </div>
            <Link to="/dolce/torte" className={styles.cakesCtaAll}>
              {t('site.home.cakes.ctaAll')}
            </Link>
          </div>
        </Reveal>
        <div className={styles.cakesGrid}>
          {cakes.map((c, i) => (
            <Reveal key={c.slug} delay={i * 120}>
              <Link to="/dolce/torte/cake-design" className={styles.cakeCard}>
                <div className={styles.cakeCardImg}>
                  <img src={c.img} alt={c.name} loading="lazy" />
                </div>
                <div className={styles.cakeCardBody}>
                  <h3 className={styles.cakeCardTitle}>{c.name}</h3>
                  <p className={styles.cakeCardDesc}>{c.desc}</p>
                  <div className={styles.cakeCardCta}>
                    {t('site.home.cakes.ctaItem')}
                    <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Flavours() {
  const { t } = useTranslation();
  return (
    <section className={styles.flavoursSection}>
      <div className={styles.flavoursInner}>
        <Reveal>
          <div className={styles.flavoursHeader}>
            <span className={styles.flavoursEyebrow}>
              {t('site.home.flavours.eyebrow')}
            </span>
            <h2 className={styles.flavoursHeading}>
              {t('site.home.flavours.heading')}
            </h2>
            <p className={styles.flavoursBody}>
              {t('site.home.flavours.body')}
            </p>
          </div>
        </Reveal>
        <div className={styles.flavoursGrid}>
          {flavours.slice(0, 5).map((f, i) => (
            <Reveal key={f.name} delay={i * 80}>
              <div className={styles.flavourItem}>
                <div className={styles.flavourImg}>
                  <img src={f.img} alt={f.name} loading="lazy" />
                </div>
                <h3 className={styles.flavourName}>{f.name}</h3>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className={styles.flavoursFooter}>
            <p className={styles.flavoursNote}>
              {t('site.home.flavours.note')}
            </p>
            <Link to="/dolce/torte/gusti" className={styles.flavoursCta}>
              {t('site.home.flavours.cta')}
              <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ReviewsBlock() {
  const { t } = useTranslation();
  return (
    <section className={styles.reviewsSection}>
      <div className={styles.reviewsInner}>
        <Reveal>
          <div className={styles.reviewsHeader}>
            <span className={styles.reviewsEyebrow}>
              {t('site.home.reviews.eyebrow')}
            </span>
            <h2 className={styles.reviewsHeading}>
              {t('site.home.reviews.heading')}
            </h2>
          </div>
        </Reveal>
        <div className={styles.reviewsGrid}>
          {reviews.map((r, i) => (
            <Reveal key={r.who} delay={i * 100}>
              <figure className={styles.reviewFigure}>
                <blockquote className={styles.reviewQuote}>
                  «{r.text}»
                </blockquote>
                <figcaption className={styles.reviewCaption}>
                  — {r.who}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationBlock() {
  const { t } = useTranslation();
  return (
    <section className={styles.locationSection}>
      <div className={styles.locationInner}>
        <Reveal>
          <span className={styles.locationEyebrow}>
            {t('site.home.location.eyebrow')}
          </span>
          <h2 className={styles.locationHeading}>
            {t('site.home.location.city')}
            <br />
            {t('site.home.location.region')}
          </h2>
          <div className={styles.locationInfo}>
            <div className={styles.locationRow}>
              <MapPin size={20} className={styles.locationIcon} />
              <div>
                <div className={styles.locationLabel}>
                  {t('site.home.location.address1')}
                </div>
                <div className={styles.locationText}>
                  {t('site.home.location.address2')}
                </div>
              </div>
            </div>
            <div className={styles.locationRow}>
              <Clock size={20} className={styles.locationIcon} />
              <div>
                <div className={styles.locationLabel}>
                  {t('site.home.location.daysWeek')}
                </div>
                <div className={styles.locationText}>
                  {t('site.home.location.hoursWeek')}
                </div>
                <div
                  className={classNames(
                    styles.locationLabel,
                    styles.locationTextMt,
                  )}
                >
                  {t('site.home.location.daysSunday')}
                </div>
                <div className={styles.locationText}>
                  {t('site.home.location.hoursSunday')}
                </div>
              </div>
            </div>
          </div>
          <Link to="/dove-siamo" className={styles.locationCta}>
            {t('site.home.location.cta')}
            <ArrowRight size={14} />
          </Link>
        </Reveal>
        <Reveal delay={200}>
          <div className={styles.locationMap}>
            <iframe
              title={t('site.home.location.mapTitle')}
              src="https://www.openstreetmap.org/export/embed.html?bbox=15.78%2C40.62%2C15.84%2C40.66&amp;layer=mapnik"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
