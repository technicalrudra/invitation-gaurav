import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import Divider from '../motifs/Divider';
import './CoupleSlide.css';

function CoupleSlide() {
  const { invocation, couple } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="couple-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className="couple-slide__deva" lang="hi" variants={item}>
        {invocation.devanagari}
      </motion.p>

      <motion.p className="couple-slide__eyebrow" variants={item}>
        {invocation.eyebrow}
      </motion.p>

      <motion.div className="couple-slide__person" variants={item}>
        <h2 className="couple-slide__name">{couple.groom.firstName}</h2>
        <p className="couple-slide__lineage">{couple.groom.lineage}</p>
      </motion.div>

      <motion.div variants={item}>
        <Divider variant="glyph" />
      </motion.div>

      <motion.div className="couple-slide__person" variants={item}>
        <h2 className="couple-slide__name">{couple.bride.firstName}</h2>
        <p className="couple-slide__lineage">{couple.bride.lineage}</p>
      </motion.div>

      <motion.p className="couple-slide__invite" variants={item}>
        {couple.invitationLine}
      </motion.p>
    </motion.div>
  );
}

export default CoupleSlide;
