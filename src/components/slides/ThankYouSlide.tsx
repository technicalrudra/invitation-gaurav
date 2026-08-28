import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import Divider from '../motifs/Divider';
import './ThankYouSlide.css';

// rsvpFormUrl / rsvpMailto are TODO fields in weddingData.ts — optional until set.
const closing = weddingData.closing as typeof weddingData.closing & {
  rsvpFormUrl?: string;
  rsvpMailto?: string;
};

function ThankYouSlide() {
  const { couple } = weddingData;
  const { container, item } = useRevealVariants();
  const rsvpHref = closing.rsvpFormUrl ?? closing.rsvpMailto;

  return (
    <motion.div
      className="thank-you-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className="thank-you-slide__message" variants={item}>
        {closing.message}
      </motion.p>

      <motion.div variants={item}>
        <Divider variant="line" />
      </motion.div>

      <motion.p className="thank-you-slide__names" variants={item}>
        {couple.bride.firstName} &amp; {couple.groom.firstName}
      </motion.p>

      <motion.p className="thank-you-slide__signoff" variants={item}>
        {closing.signoff}
      </motion.p>

      {rsvpHref && (
        <motion.a
          className="thank-you-slide__rsvp"
          href={rsvpHref}
          target={closing.rsvpFormUrl ? '_blank' : undefined}
          rel={closing.rsvpFormUrl ? 'noopener' : undefined}
          variants={item}
        >
          RSVP
        </motion.a>
      )}
    </motion.div>
  );
}

export default ThankYouSlide;
