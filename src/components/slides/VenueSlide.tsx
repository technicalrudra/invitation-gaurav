import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import Divider from '../motifs/Divider';
import './VenueSlide.css';

function VenueSlide() {
  const { venue } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="venue-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className="venue-slide__eyebrow" variants={item}>
        Venue
      </motion.p>

      <motion.h2 className="venue-slide__name" variants={item}>
        {venue.name}
      </motion.h2>

      <motion.p className="venue-slide__address" variants={item}>
        {venue.address}
      </motion.p>

      <motion.div variants={item}>
        <Divider variant="line" />
      </motion.div>

      <motion.div className="venue-slide__map" variants={item}>
        <iframe
          src={venue.mapEmbedUrl}
          title={`Map showing ${venue.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>

      <motion.a
        className="venue-slide__directions"
        href={venue.directionsUrl}
        target="_blank"
        rel="noopener"
        variants={item}
      >
        Get Directions
      </motion.a>
    </motion.div>
  );
}

export default VenueSlide;
