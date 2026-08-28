import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import './BlessingsSlide.css';

function BlessingsSlide() {
  const { blessings } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="blessings-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div className="blessings-slide__ornament" variants={item} aria-hidden="true">
        <span />
      </motion.div>

      <motion.h2 className="blessings-slide__title" variants={item}>
        {blessings.title}
      </motion.h2>

      <motion.ul className="blessings-slide__names" variants={item}>
        {blessings.names.map((name) => (
          <li className="blessings-slide__name" key={name}>
            {name}
          </li>
        ))}
      </motion.ul>

      <motion.p className="blessings-slide__note" variants={item}>
        {blessings.note}
      </motion.p>

      <motion.div className="blessings-slide__ornament blessings-slide__ornament--bottom" variants={item} aria-hidden="true">
        <span />
      </motion.div>
    </motion.div>
  );
}

export default BlessingsSlide;
