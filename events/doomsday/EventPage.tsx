import { useCallback, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useNavigationType,
} from 'react-router-dom';
import EventLoader from './EventLoader';
import EventProductCard from './EventProductCard';
import { eventProducts } from './products';
import './event.css';
import {
  eventArtwork,
  eventEnabled,
  eventPath,
  getStorefrontEventStatus,
  playEventTransition,
  useEventClock,
} from './event';

export function EventPromotion({
  placement,
  bannerActive = false,
}: {
  placement: 'banner' | 'bubble';
  bannerActive?: boolean;
}) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [entering, setEntering] = useState(false);

  const openEvent = useCallback(() => {
    setEntering(false);
    window.scrollTo(0, 0);
    navigate(eventPath, { state: { eventTransitionPlayed: true } });
  }, [navigate]);

  const startTransition = (click: MouseEvent<HTMLAnchorElement>) => {
    if (
      !playEventTransition ||
      click.button !== 0 ||
      click.metaKey ||
      click.ctrlKey ||
      click.shiftKey ||
      click.altKey
    ) {
      return;
    }

    click.preventDefault();
    setEntering(true);
  };

  const isBanner = placement === 'banner';
  const visible = isBanner
    ? bannerActive
    : pathname === '/' || pathname === '/products';

  const now = useEventClock(visible);
  const status = getStorefrontEventStatus(now, search);

  if (entering) return <EventLoader onComplete={openEvent} />;

  // The banner hides after the event. The bubble becomes an enquiry link.
  const showEnquiry = !isBanner && eventEnabled && status === 'ended';

  if (!visible || (status !== 'live' && !showEnquiry)) return null;

  if (isBanner) {
    return (
      <Link
        to={eventPath}
        onClick={startTransition}
        aria-label="View the Avengers: Doomsday collection"
        className="absolute inset-0 z-20 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      />
    );
  }

  return (
    <Link
      to={eventPath}
      onClick={startTransition}
      aria-label="Enquire about Doomsday products"
      className="doom-overlay"
    >
      <img
        src={eventArtwork.overlay}
        alt=""
        width="384"
        height="384"
      />
      <span className="doom-enquire-now" aria-hidden="true">
        ENQUIRE NOW
      </span>
    </Link>
  );
}

export default function EventPage() {
  const { search, state } = useLocation();

  const transitionPlayed =
    useNavigationType() === 'PUSH' &&
    state?.eventTransitionPlayed === true;

  const [showLoader, setShowLoader] = useState(
    playEventTransition && !transitionPlayed,
  );

  const dismissLoader = useCallback(() => setShowLoader(false), []);
  const status = getStorefrontEventStatus(useEventClock(true), search);

  return (
    <article className="doom-page">
      {showLoader && <EventLoader onComplete={dismissLoader} />}

      <section className="doom-hero">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={eventArtwork.heroMobile}
          />
          <img src={eventArtwork.hero} alt="" fetchPriority="high" />
        </picture>

        <div className="doom-hero-copy">
          <p className="doom-kicker">Avengers: Doomsday</p>
          <h1>
            The world
            <br />
            is his.
          </h1>
          <p className="doom-kicker doom-tagline">Dress accordingly.</p>
          <p>
            An exclusive uniform for the end of everything.
            <br />
            Oversized silhouettes. Uncompromising presence.
          </p>

          {status === 'live' ? (
            <a href="#collection" className="doom-action">
              Enter the collection <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <div className="doom-status" role="status">
              <p>
                {status === 'ended'
                  ? 'Limited-time stock is over'
                  : 'Sold out'}
              </p>
              {status === 'ended' && (
                <p className="doom-enquiry-note">
                  Ask us about a restock and delivery estimates below.
                </p>
              )}
            </div>
          )}

          {status !== 'ended' && (
            <p className="doom-kicker">
              Limited run · Ends 11 December at 12:00 a.m. IST
            </p>
          )}
        </div>
      </section>

      <div className="doom-sub-banner">
        <strong className="doom-world-title">The World of Doom</strong>
      </div>

      <section id="collection" className="doom-collection">
        <div className="doom-section">
          <h2>{status === 'ended' ? 'Event pieces' : 'The collection'}</h2>

          <ul className="doom-products">
            {eventProducts.map((product) => (
              <EventProductCard
                key={product.id}
                product={product}
                live={status === 'live'}
                ended={status === 'ended'}
              />
            ))}
          </ul>
        </div>
      </section>

      {status === 'live' && (
        <>
          <section className="doom-feature">
            <img
              src={eventArtwork.bottom}
              alt="Doomsday T-shirt hanging on display"
              loading="lazy"
            />

            <div>
              <p className="doom-world-title">The World of Doom</p>
              <h2>
                All will
                <br />
                <strong>bow.</strong>
              </h2>
              <p className="doom-kicker doom-tagline">Not you.</p>
              <p>
                Born from the ruins. Made for those who refuse to disappear. A
                collision of brutal architecture, battle-worn textures and
                uncompromising streetwear.
              </p>
              <p>This is a declaration.</p>
            </div>
          </section>

          <section className="doom-section">
            <h2>No detail surrenders.</h2>
            <div className="doom-detail-blocks">
              <div>
                <h3>Heavy by design</h3>
                <p>Oversized silhouettes. Unmistakable presence.</p>
              </div>
              <div>
                <h3>Forged, not finished</h3>
                <p>Battle-worn graphics and an uncompromising look.</p>
              </div>
              <div>
                <h3>Finite by nature</h3>
                <p>Available while the event lasts.</p>
              </div>
            </div>
          </section>
        </>
      )}
    </article>
  );
}