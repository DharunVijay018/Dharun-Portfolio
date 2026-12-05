import { motion } from 'framer-motion';
import { SECTION_VIEWPORT, fadeUpVariants, staggerContainerVariants } from '../utils/motion';

const PIPELINE_STEPS = [
  { label: 'Voice Input' },
  { label: 'Wake-word Detection' },
  { label: 'Speech Recognition' },
  { label: 'AI Agent', highlight: true },
  { label: 'Permission Validation', highlight: true },
  { label: 'Tool Execution' },
  { label: 'Response Generation' },
  { label: 'Voice Output' },
];

export function JarvisArchitecture() {
  return (
    <motion.div
      className="jarvis-arch"
      aria-label="J.A.R.V.I.S. verified system architecture"
      initial="hidden"
      whileInView="visible"
      viewport={SECTION_VIEWPORT}
      variants={staggerContainerVariants}
    >
      <div className="jarvis-arch__header">
        <span className="mono-label mono-label--red">System Architecture Flow</span>
        <span className="mono-label">Local Windows Execution · Private Implementation</span>
      </div>

      <ol className="jarvis-pipeline" aria-label="J.A.R.V.I.S. processing pipeline">
        {PIPELINE_STEPS.map((node, index) => (
          <motion.li
            key={node.label}
            variants={fadeUpVariants}
            className={`jarvis-pipeline__step ${
              node.highlight ? 'jarvis-pipeline__step--core' : ''
            }`}
          >
            <span className="jarvis-pipeline__tag">
              {node.highlight ? 'Core Gate' : 'Stage'}
            </span>
            <span className="jarvis-pipeline__label">{node.label}</span>
            {index < PIPELINE_STEPS.length - 1 && (
              <span className="jarvis-pipeline__arrow" aria-hidden="true">
                &rarr;
              </span>
            )}
          </motion.li>
        ))}
      </ol>

      <div className="jarvis-arch__grid">
        <motion.div className="jarvis-node" variants={fadeUpVariants}>
          <span className="jarvis-node__kicker">Input &amp; Voice Layer</span>
          <h4 className="jarvis-node__title">Offline Trigger &amp; Speech Pipeline</h4>
          <ul className="jarvis-node__list">
            <li>Offline wake-word detection (openwakeword)</li>
            <li>Speech activity detection &amp; Groq Whisper STT</li>
          </ul>
        </motion.div>

        <motion.div className="jarvis-node jarvis-node--core" variants={fadeUpVariants}>
          <span className="jarvis-node__kicker">Core &amp; Permission Gate</span>
          <h4 className="jarvis-node__title">Python Agent, SQLite &amp; Safety</h4>
          <ul className="jarvis-node__list">
            <li>Groq multi-step agent &amp; model routing</li>
            <li>Three-level permission validation &amp; emergency stop</li>
            <li>Persistent local SQLite memory</li>
          </ul>
        </motion.div>

        <motion.div className="jarvis-node" variants={fadeUpVariants}>
          <span className="jarvis-node__kicker">Automation &amp; Output</span>
          <h4 className="jarvis-node__title">Execution &amp; Voice Synthesis</h4>
          <ul className="jarvis-node__list">
            <li>Playwright browser &amp; Windows UI automation</li>
            <li>Office/PDF document authoring &amp; reminders</li>
            <li>Fish Audio text-to-speech output</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}
