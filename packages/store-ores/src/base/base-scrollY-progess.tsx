import { motion, useScroll } from "framer-motion";

export function BaseScrollYProgress() {
    const { scrollYProgress } = useScroll();

    return (
        <motion.div
            className=" z-[99999] bg-[#ff6937] fixed top-0 left-0 right-0 h-[3px] transform origin-top-left "
            style={{ scaleX: scrollYProgress }}
        />
    );
}