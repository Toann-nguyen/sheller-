import { Rate } from "antd";
import CountUp from 'react-countup';
import { useTranslation } from "react-i18next";
import { useInView } from "react-intersection-observer";
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const Part7Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part7" })
    const boxVariant = {
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, x: 50, }
    };
    const { ref, inView } = useInView({ threshold: 0 });

    return <div className="w-full flex justify-center">
        <div className="md:py-10 max-w-[1200px] w-full px-4 xl:px-0 flex-col py-5 flex lg:flex-row lg:py-20 lg:space-x-4">
            <div className="w-full space-y-2 lg:w-1/3 flex flex-col md:space-y-5">
                <span className="md:text-2xl text-xl items-center lg:text-3xl font-medium whitespace-nowrap ">{t("header")}</span>
                <span className="text-md text-gray-500 md:text-lxl">{t("desc")}</span>
                <div className="md:space-x-6 space-x-8 flex lg:space-x-[67px]">
                    <div className="flex flex-col space-y-1">

                        <span ref={ref} className="text-xl md:text-3xl font-medium">
                            {inView ? <CountUp start={0} end={99} duration={3} /> : null} +</span>
                        <span className="text-lmd text-gray-500 lg:text-llg">{t("customer")}</span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <span ref={ref} className=" max-md:text-xl text-3xl font-medium">
                            {inView ? <CountUp start={0} end={50} duration={3} /> : null}+
                        </span>
                        <span className="max-md:text-lmd text-gray-500 text-llg">{t("review")}</span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <span ref={ref} className=" max-md:text-xl text-3xl font-medium">
                            {inView ? <CountUp start={0} end={50} duration={3} /> : null}+
                        </span>
                        <span className="max-md:text-lmd text-gray-500 text-llg">{t("exvaluate")}</span>
                    </div>
                </div>
            </div>
            <div className="w-full pl-0 space-y-3 lg:w-2/3 flex flex-col md:space-y-5">
                <div className="pt-4 space-x-3 overflow-auto w-full flex ">
                    <BaseScrollAnimation boxVariantCustom={boxVariant} children={
                        <div className="lg:inline-grid md:w-[319px] lg:w-[355px] lg:h-[352px] max-md:w-[280px] h-full p-3 bg-gray-50 md:p-7 flex flex-col">
                            <div className="flex">
                                <Rate disabled style={{ color: '#ffc248', fontSize: '16px' }} defaultValue={5} />
                            </div>
                            <span className=" pb-[46px] text-lmd text-gray-500 md:text-lg py-5 border-b">{t("comment1")}</span>
                            <div className="flex flex-row space-x-3 py-4">
                                <img src={'/images/avatar.png'} className="max-md:w-10 max-md:h-10 w-[60px] h-[60px] object-cover" />
                                <div className="flex flex-col space-y-1">
                                    <span className="text-md font-medium md:text-llg">{t("name1")}</span>
                                    <span className="text-lxs md:text-lmd text-gray-500">{t("company1")}</span>
                                </div>
                            </div>
                        </div>} />
                    <BaseScrollAnimation className="hidden lg:block" boxVariantCustom={boxVariant} children={
                        <div className="lg:inline-grid md:w-[319px] lg:w-[355px] lg:h-[352px] max-md:w-[280px] h-full p-3 bg-gray-50 md:p-7 flex flex-col">
                            <div className="flex">
                                <Rate disabled style={{ color: '#ffc248', fontSize: '16px' }} defaultValue={5} />
                            </div>
                            <span className=" text-lmd text-gray-500 md:text-lg py-5 border-b">{t("comment2")}</span>
                            <div className="flex flex-row space-x-3 py-4">
                                <img src={'/images/avatar.png'} className="max-md:w-10 max-md:h-10 w-[60px] h-[60px] object-cover" />
                                <div className="flex flex-col space-y-1">
                                    <span className="max-md:text-md font-medium text-llg">{t("name2")}</span>
                                    <span className="text-lxs md:text-lmd text-gray-500">{t("company2")}</span>
                                </div>
                            </div>
                        </div>} />
                </div>
                <div className="max-md:hidden flex space-x-3 ">
                    <button className="bg-gray-50 w-10 rounded-sm hover:bg-gray-100">
                        <IconBase icon={"arrowleft"} size={40} color={Colors.gray[300]} />
                    </button>
                    <button className="bg-gray-50 w-10 rounded-sm hover:bg-gray-100">
                        <IconBase icon={"arrowright"} size={40} color={Colors.gray[500]} />
                    </button>
                </div>
            </div>
        </div>
    </div>

}