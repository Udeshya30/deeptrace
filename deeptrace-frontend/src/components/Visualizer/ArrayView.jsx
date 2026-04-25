import { motion } from "framer-motion";

export default function ArrayView({ array, activeIndices }) {
  return (
    <div className="array-container">
      <h5 className="mb-3">Array</h5>

      <div className="array-bars">
        {array.map((value, index) => {
          const isActive = activeIndices.includes(index);

          return (
            <motion.div
              key={index}
              className={`array-bar ${isActive ? "active-bar" : ""}`}
              style={{ height: `${value * 20}px` }}
              layout
            >
              <span>{value}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}