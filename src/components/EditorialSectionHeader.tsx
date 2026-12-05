import { motion } from 'framer-motion';
import {
  SECTION_VIEWPORT,
  fadeUpVariants,
  lineExpandVariants,
  maskRevealVariants,
  staggerContainerVariants,
} from '../utils/motion';

interface EditorialSectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  headingId: string;
  metaRight?: string;
}

export function EditorialSectionHeader({
  label,
  title,
  subtitle,
  headingId,
  metaRight,
}: EditorialSectionHeaderProps) {
  return (
    <motion.div
      className="section-header"
      initial="hidden"
      whileInView="visible"
      viewport={SECTION_VIEWPORT}
      variants={staggerContainerVariants}
    >
      <div className="section-header__topline">
        <motion.span className="section-index" variants={fadeUpVariants}>
          <span className="section-index__marker" aria-hidden="true" />
          <span className="section-index__label">{label}</span>
        </motion.span>

        <motion.div className="section-header__rule" variants={lineExpandVariants} aria-hidden="true" />

        {metaRight && (
          <motion.span className="mono-label section-header__meta" variants={fadeUpVariants}>
            {metaRight}
          </motion.span>
        )}
      </div>

      <div className="section-title-mask">
        <motion.h2 id={headingId} className="section-title" variants={maskRevealVariants}>
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p className="section-subtitle" variants={fadeUpVariants}>
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
