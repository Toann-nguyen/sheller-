

import { motion, useAnimation } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

interface IProps {
    children: React.ReactNode
    boxVariantCustom?: any
    className?: string

}

export const BaseScrollAnimation = ({ children, boxVariantCustom, className }: IProps) => {

    const control = useAnimation();
    const [ref, inView] = useInView();
    const [animationPlayed, setAnimationPlayed] = useState(false);

    const boxVariant = {
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, x: -50, }
    };
    useEffect(() => {
        if (inView) {
            control.start("visible");
        } else {
            control.start("hidden");
        }
    }, [control, inView]);

    // useEffect(() => {
    //     if (inView && !animationPlayed) {
    //         control.start("visible");
    //         setAnimationPlayed(true)
    //     }
    // }, [control, inView, animationPlayed]);


    return (
        <motion.div
            className={className? className : ""}
            ref={ref}
            variants={boxVariantCustom ? boxVariantCustom : boxVariant}
            initial="hidden"
            animate={control}
        >
            {children}
        </motion.div>
    );
};

