import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import { Link } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType } from 'embla-carousel';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import classNames from 'classnames';
import type { FeaturedProductBannerItem } from '@/types/featuredProductsBanner';
import styles from './FeaturedProductsBanner.module.scss';

const AUTOPLAY_MS = 5500;
const LINK_DRAG_PX = 8;
const EXIT_IMG_MS = 3300;

type FeaturedProductsBannerProps = {
  items: FeaturedProductBannerItem[];
};

export function FeaturedProductsBanner({ items }: FeaturedProductsBannerProps) {
  const labelId = useId();
  const sorted = useMemo(
    () => [...items].sort((a, b) => a.sortOrder - b.sortOrder),
    [items],
  );
  const emblaOptions = useMemo(
    () => ({
      loop: sorted.length > 1,
      align: 'start' as const,
      duration: 52,
      skipSnaps: false,
      dragFree: false,
      watchDrag: (_api: EmblaCarouselType, evt: MouseEvent | TouchEvent) => {
        const t = evt.target;
        if (!t || !(t instanceof HTMLElement)) return true;
        return !t.closest('[data-banner-product-link]');
      },
    }),
    [sorted.length],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions);
  const [index, setIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const lastSnapRef = useRef(-1);
  const exitImgTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hoverPauseRef = useRef(false);
  const dragPauseRef = useRef(false);
  const linkDragRef = useRef({ x: 0, y: 0, exceeded: false });
  const linkWindowListenersRef = useRef<{
    move: (e: PointerEvent) => void;
    up: () => void;
  } | null>(null);

  const onBannerLinkPointerDown = useCallback(
    (e: ReactPointerEvent<HTMLAnchorElement>) => {
      const prev = linkWindowListenersRef.current;
      if (prev) {
        window.removeEventListener('pointermove', prev.move);
        window.removeEventListener('pointerup', prev.up);
        window.removeEventListener('pointercancel', prev.up);
        linkWindowListenersRef.current = null;
      }
      linkDragRef.current = { x: e.clientX, y: e.clientY, exceeded: false };
      const move = (ev: PointerEvent) => {
        if (
          Math.abs(ev.clientX - linkDragRef.current.x) > LINK_DRAG_PX ||
          Math.abs(ev.clientY - linkDragRef.current.y) > LINK_DRAG_PX
        ) {
          linkDragRef.current.exceeded = true;
        }
      };
      const up = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        linkWindowListenersRef.current = null;
      };
      linkWindowListenersRef.current = { move, up };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    },
    [],
  );

  const onBannerLinkClick = useCallback(
    (e: ReactMouseEvent<HTMLAnchorElement>) => {
      if (linkDragRef.current.exceeded) {
        e.preventDefault();
        linkDragRef.current.exceeded = false;
      }
    },
    [],
  );

  const clearAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);

  const startAutoplay = useCallback(() => {
    clearAutoplay();
    if (
      !emblaApi ||
      sorted.length < 2 ||
      hoverPauseRef.current ||
      dragPauseRef.current
    )
      return;
    autoplayRef.current = setInterval(() => scrollNext(), AUTOPLAY_MS);
  }, [clearAutoplay, emblaApi, sorted.length, scrollNext]);

  useEffect(() => {
    return () => {
      const prev = linkWindowListenersRef.current;
      if (prev) {
        window.removeEventListener('pointermove', prev.move);
        window.removeEventListener('pointerup', prev.up);
        window.removeEventListener('pointercancel', prev.up);
        linkWindowListenersRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const next = emblaApi.selectedScrollSnap();
      const prev = lastSnapRef.current;
      if (prev !== -1 && prev !== next) {
        if (exitImgTimeoutRef.current) {
          clearTimeout(exitImgTimeoutRef.current);
          exitImgTimeoutRef.current = null;
        }
        setExitingIndex(prev);
        exitImgTimeoutRef.current = setTimeout(() => {
          setExitingIndex(null);
          exitImgTimeoutRef.current = null;
        }, EXIT_IMG_MS);
      }
      lastSnapRef.current = next;
      setIndex(next);
    };
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
      if (exitImgTimeoutRef.current) {
        clearTimeout(exitImgTimeoutRef.current);
        exitImgTimeoutRef.current = null;
      }
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    startAutoplay();
    const onPointerDown = () => {
      dragPauseRef.current = true;
      clearAutoplay();
    };
    const onSettle = () => {
      dragPauseRef.current = false;
      if (!hoverPauseRef.current) startAutoplay();
    };
    emblaApi.on('pointerDown', onPointerDown);
    emblaApi.on('settle', onSettle);
    return () => {
      emblaApi.off('pointerDown', onPointerDown);
      emblaApi.off('settle', onSettle);
      clearAutoplay();
    };
  }, [emblaApi, startAutoplay, clearAutoplay]);

  if (sorted.length === 0) return null;

  return (
    <section
      className={styles.section}
      aria-labelledby={labelId}
      aria-roledescription="carousel"
    >
      <div className={styles.inner}>
        <p id={labelId} className={styles.eyebrow}>
          Prodotti in evidenza
        </p>
        <div
          className={styles.carousel}
          onMouseEnter={() => {
            hoverPauseRef.current = true;
            clearAutoplay();
          }}
          onMouseLeave={() => {
            hoverPauseRef.current = false;
            startAutoplay();
          }}
        >
          <div className={styles.track}>
            <div ref={emblaRef} className={styles.embla}>
              <div className={styles.emblaContainer}>
                {sorted.map((item, i) => (
                  <div
                    key={item.id}
                    className={styles.slide}
                    data-active={i === index ? 'true' : 'false'}
                    data-exiting={exitingIndex === i ? 'true' : 'false'}
                    aria-roledescription="slide"
                  >
                    <div className={styles.slideGrid}>
                      <div className={styles.imagePanel}>
                        <Link
                          to={item.href}
                          data-banner-product-link
                          onPointerDown={onBannerLinkPointerDown}
                          onClick={onBannerLinkClick}
                          className={styles.imageLink}
                        >
                          <img
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            className={classNames(
                              styles.slideImg,
                              'featured-banner-slide-img',
                            )}
                            draggable={false}
                            loading="lazy"
                          />
                        </Link>
                      </div>
                      <div className={styles.textPanel}>
                        <span className={styles.slideEyebrow}>
                          {item.category}
                        </span>
                        <h2 className={styles.slideTitle}>{item.title}</h2>
                        <p className={styles.slideDesc}>{item.description}</p>
                        <Link
                          to={item.href}
                          data-banner-product-link
                          onPointerDown={onBannerLinkPointerDown}
                          onClick={onBannerLinkClick}
                          className={styles.slideCta}
                        >
                          {item.ctaLabel}
                          <ChevronRight
                            size={12}
                            strokeWidth={1.35}
                            className={styles.slideCtaIcon}
                            aria-hidden
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.controls}>
              <button
                type="button"
                onClick={scrollPrev}
                className={classNames(styles.navBtn, styles['navBtn--prev'])}
                aria-label="Slide precedente"
              >
                <ChevronLeft size={16} strokeWidth={1.35} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                className={classNames(styles.navBtn, styles['navBtn--next'])}
                aria-label="Slide successiva"
              >
                <ChevronRight size={16} strokeWidth={1.35} />
              </button>
            </div>
          </div>
          <div className={styles.dots}>
            {sorted.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => emblaApi?.scrollTo(i)}
                className={classNames(styles.dot, {
                  [styles['dot--active']]: i === index,
                })}
                aria-label={`Vai alla slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
