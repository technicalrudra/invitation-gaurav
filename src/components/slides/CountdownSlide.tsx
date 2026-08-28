import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import './CountdownSlide.css';

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

function getCountdownParts(targetISO: string) {
  const remaining = Math.max(new Date(targetISO).getTime() - Date.now(), 0);

  return [
    { label: 'Days', value: Math.floor(remaining / DAY) },
    { label: 'Hours', value: Math.floor((remaining % DAY) / HOUR) },
    { label: 'Mins', value: Math.floor((remaining % HOUR) / MINUTE) },
    { label: 'Secs', value: Math.floor((remaining % MINUTE) / SECOND) },
  ];
}

function CountdownSlide() {
  const { container, item } = useRevealVariants();
  const [parts, setParts] = useState(() => getCountdownParts(weddingData.countdownTargetISO));
  const { couple, primaryEvent } = weddingData;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setParts(getCountdownParts(weddingData.countdownTargetISO));
    }, SECOND);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="countdown-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div className="countdown-slide__frame" variants={item}>
        <p className="countdown-slide__eyebrow">
          {couple.bride.firstName} &amp; {couple.groom.firstName}
        </p>

        <h2 className="countdown-slide__title">
          Our Forever
          <span>Begins In</span>
        </h2>

        <div className="countdown-slide__divider" aria-hidden="true">
          <span />
        </div>

        <p className="countdown-slide__date">
          {primaryEvent.date} &middot; {primaryEvent.time}
        </p>

        <div className="countdown-slide__grid" aria-label="Countdown to wedding ceremony">
          {parts.map((part) => (
            <div className="countdown-slide__unit" key={part.label}>
              <p className="countdown-slide__number">{part.value.toString().padStart(2, '0')}</p>
              <p className="countdown-slide__label">{part.label}</p>
            </div>
          ))}
        </div>

        <p className="countdown-slide__closing">Until we celebrate together</p>
      </motion.div>
    </motion.div>
  );
}

export default CountdownSlide;
