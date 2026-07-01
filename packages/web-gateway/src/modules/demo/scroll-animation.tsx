

import { motion, useAnimation, useScroll } from "framer-motion";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
import { ThreeDExpample } from "./3D-example";
import { LoginGoogle } from "./login-google";
import { ToggleMenu } from "./toggle-menu";
import FollowPointer from "./use-follow-pointer";
// import "./style.css";

const boxVariant = {
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
    hidden: { opacity: 0, scale: 0, y: 300, }

};
// const boxVariant = {
//     visible: { opacity: 1, y: 200, transition: { duration: 0.5 } },
//     hidden: { opacity: 1, y: 0 }

// };

 export const Box = () => {

    const control = useAnimation();
    const [ref, inView] = useInView();

    useEffect(() => {
        if (inView) {
            control.start("visible");
        } else {
            control.start("hidden");
        }
    }, [control, inView]);
    const { t, } = useTranslation("home-public", { keyPrefix: "part6" })
    const data = [
        {
            id: 1,
            label: t("card1"),
            icon: "/images/company-outline.png",
            desc: t("desc1")
        },
        {
            id: 2,
            label: t("card2"),
            icon: "/images/pos-outline.png",
            desc: t("desc2")
        },
        {
            id: 3,
            label: t("card3"),
            icon: "/images/saler-outline.png",
            desc: t("desc3")
        },
        {
            id: 4,
            label: t("card4"),
            icon: "/images/businesssystem-outline.png",
            desc: t("desc4")
        },
        {
            id: 5,
            label: t("card5"),
            icon: "/images/hospitat-outline1.png",
            desc: t("desc5")
        },
        {
            id: 6,
            label: t("card6"),
            icon: "/images/education-outline1.png",
            desc: t("desc6")
        },
        {
            id: 7,
            label: t("card7"),
            icon: "/images/service-outline.png",
            desc: t("desc7")
        },
        {
            id: 8,
            label: t("card8"),
            icon: "/images/contract-outline1.png",
            desc: t("desc8")
        },

    ]

    return (
        <motion.div
            className="box"
            ref={ref}
            variants={boxVariant}
            initial="hidden"
            animate={control}
        >
            <div className="md:py-10 max-md:py-5  w-full  lg:py-20 flex flex-col justify-center items-center">
                <div className="md:px-[70px] max-sm:w-[343px] max-sm:px-0 max-md:px-3 w-full flex flex-col justify-center items-center">
                    <span className="max-md:text-xl max-md:pb-5 text-3xl font-medium pb-10">{t("header")}</span>
                    <div className="max-md:grid-cols-2 max-md:gap-3 grid grid-cols-4 gap-5">
                        {data.map((item, index) => <div key={index} className=" max-sm:w-[166px] max-sm:h-[216px] max-md:p-4 lg:w-[285px] lg:h-[269px] bg-white flex flex-col p-5 rounded-sm hover:drop-shadow-xl">
                            <img src={item.icon} className=" object-contain md:w-[50px] md:h-[50px] max-md:w-[34px] max-md:h-[40px] lg:w-[72px] lg:h-[72px]" />
                            <span className="md:text-md max-md:text-md  font-medium lg:text-xl py-3">{item.label}</span>
                            <span className=" max-md:text-md text-gray-500 text-lg">{item.desc}</span>
                        </div>)}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export function ScrollAimation() {
    const { scrollYProgress } = useScroll();

    return (
        <div className="bg-black  w-full h-full flex flex-col justify-center items-center">
            <motion.div
                className=" z-[99999] bg-[#ff6937] fixed top-0 left-0 right-0 h-[3px] transform origin-top-left "
                style={{ scaleX: scrollYProgress }}
            />
            {/* <ScrollHideNavbar /> */}
            <ToggleMenu/>
            <FollowPointer />
            <ThreeDExpample />
            <LoginGoogle/>
            <Box />
            <Box />
            <Box />
            <Box />
        </div>

    );
}