import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import "./DriftReveal.css";

export default function DriftReveal() {
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: ["start 92%", "end 76%"],
  });
  const tilt = useTransform(scrollYProgress, [0, .55], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, .48, .85], [.8, 1, .93]);
  const phoneX = useTransform(scrollYProgress, [.32, .74], ["85%", "0%"]);
  const phoneY = useTransform(scrollYProgress, [.32, .74], ["24%", "0%"]);
  const phoneOpacity = useTransform(scrollYProgress, [.32, .58], [0, 1]);
  const receiptY = useTransform(scrollYProgress, [.65, .95], [50, 0]);
  const receiptOpacity = useTransform(scrollYProgress, [.65, .93], [0, 1]);

  return (
    <div ref={scene} className="drift-scene">
      <div className="drift-stage">
        <div className="drift-heading">
          <h3>Drift Car Rental</h3>
          <a href="/project/drift-car-rental">View project <ArrowUpRight size={16} /></a>
        </div>
        <div className="drift-devices">
          <motion.div className="drift-browser" style={reduced ? {} : { rotateX: tilt, scale }}>
            <div className="drift-chrome"><i /><i /><i /><span>drift-car-rental.vercel.app</span></div>
            <img loading="lazy" src="/assets/project-covers/drift-desktop.webp" alt="Drift rental website on desktop" />
          </motion.div>
          <motion.div className="drift-phone" style={reduced ? {} : { x: phoneX, y: phoneY, opacity: phoneOpacity }}>
            <img loading="lazy" src="/assets/project-covers/drift-mobile.webp" alt="Drift on mobile" />
          </motion.div>
          <motion.div className="drift-receipt" aria-label="Example rental confirmation" style={reduced ? {} : { y: receiptY, opacity: receiptOpacity }}>
            <Check size={30} />
            <div><strong>Booking confirmed</strong><span><MapPin size={13} /> Kimberley · 3 days</span></div>
          </motion.div>
        </div>
        {!reduced && <motion.div className="drift-progress" style={{ scaleX: scrollYProgress }} />}
      </div>
    </div>
  );
}
