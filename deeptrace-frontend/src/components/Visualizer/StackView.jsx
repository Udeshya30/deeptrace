import { motion, AnimatePresence } from "framer-motion";

export default function StackView({ stack }) {
  return (
    <div className="stack-container">
      <h5 className="mb-3">Call Stack</h5>

      <div className="stack-box">
        <AnimatePresence>
          {stack.map((frame, index) => {
            const isTop = index === stack.length - 1;

            return (
              <motion.div
                key={frame + index}
                className={`stack-frame ${isTop ? "active-frame" : ""}`}
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100, opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {frame}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}