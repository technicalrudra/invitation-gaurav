import { motion } from 'motion/react';
import { weddingData } from '../../data/weddingData';
import { useRevealVariants } from '../../hooks/useRevealVariants';
import './FamilySlide.css';

function FamilySlide() {
  const { family } = weddingData;
  const { container, item } = useRevealVariants();

  return (
    <motion.div
      className="family-slide"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.p className="family-slide__eyebrow" variants={item}>
        With Love &amp; Blessings
      </motion.p>

      <div className="family-slide__columns">
        {family.map((side) => (
          <motion.div className="family-slide__column" key={side.label} variants={item}>
            <h2 className="family-slide__label">{side.label}</h2>
            <ul className="family-slide__members">
              {side.members.map((person) => (
                <li className="family-slide__member" key={person.name}>
                  <p className="family-slide__member-name">{person.name}</p>
                  <p className="family-slide__member-relation">{person.relation}</p>
                </li>
              ))}
            </ul>
            {side.addresses && (
              <div className="family-slide__addresses">
                {side.addresses.map((address) => (
                  <p className="family-slide__address" key={address}>
                    {address}
                  </p>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default FamilySlide;
