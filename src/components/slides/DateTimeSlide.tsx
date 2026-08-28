import { motion, type Variants } from 'motion/react';
import { weddingData, type EventItem } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import Divider from '../motifs/Divider';
import './DateTimeSlide.css';

function DateTimeSlide() {
  const { events } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="date-time-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className="date-time-slide__eyebrow" variants={item}>
        Functions &amp; Ceremonies
      </motion.p>

      {events.length === 1 ? (
        <SingleEvent event={events[0]} revealVariant={item} />
      ) : (
        <Timeline events={events} revealVariant={item} />
      )}
    </motion.div>
  );
}

function SingleEvent({ event, revealVariant }: { event: EventItem; revealVariant: Variants }) {
  return (
    <>
      <motion.h2 className="date-time-slide__title" variants={revealVariant}>
        {event.title}
      </motion.h2>

      <motion.div variants={revealVariant}>
        <Divider variant="line" />
      </motion.div>

      <motion.p className="date-time-slide__date" variants={revealVariant}>
        {event.date}
      </motion.p>

      <motion.p className="date-time-slide__day-time" variants={revealVariant}>
        {[event.day, event.time].filter(Boolean).join(' · ')}
      </motion.p>

      {event.note && (
        <motion.p className="date-time-slide__note" variants={revealVariant}>
          {event.note}
        </motion.p>
      )}

      {event.directionsUrl && (
        <motion.a
          className="date-time-slide__directions"
          href={event.directionsUrl}
          target="_blank"
          rel="noopener"
          variants={revealVariant}
        >
          Get Directions
        </motion.a>
      )}
    </>
  );
}

function Timeline({ events, revealVariant }: { events: readonly EventItem[]; revealVariant: Variants }) {
  return (
    <motion.ol className="date-time-slide__timeline" variants={revealVariant}>
      {events.map((event) => (
        <li className="date-time-slide__timeline-item" key={event.title}>
          <span className="date-time-slide__timeline-node" aria-hidden="true" />
          <h3 className="date-time-slide__timeline-title">{event.title}</h3>
          {(event.date || event.day || event.time) && (
            <p className="date-time-slide__timeline-meta">
              {[event.date, event.day, event.time].filter(Boolean).join(' · ')}
            </p>
          )}
          {event.venue && (
            <div className="date-time-slide__timeline-venue">
              <p className="date-time-slide__timeline-venue-label">Venue</p>
              {event.venue.map((line) => (
                <p className="date-time-slide__timeline-meta" key={line}>
                  {line}
                </p>
              ))}
              {event.directionsUrl && (
                <a
                  className="date-time-slide__directions"
                  href={event.directionsUrl}
                  target="_blank"
                  rel="noopener"
                >
                  Get Directions
                </a>
              )}
            </div>
          )}
          {event.note && <p className="date-time-slide__note">{event.note}</p>}
        </li>
      ))}
    </motion.ol>
  );
}

export default DateTimeSlide;
