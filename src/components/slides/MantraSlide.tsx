import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import './MantraSlide.css';

function MantraSlide() {
  const { invocation } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="mantra-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.h1 className="mantra-slide__title" variants={item}>
        Wedding Invitation
      </motion.h1>

      <motion.p className="mantra-slide__text" lang="hi" variants={item}>
        {invocation.mantra}
      </motion.p>

      <motion.p className="mantra-slide__prompt" variants={item}>
        Scroll to begin our wedding story
      </motion.p>
    </motion.div>
  );
}

export default MantraSlide;
