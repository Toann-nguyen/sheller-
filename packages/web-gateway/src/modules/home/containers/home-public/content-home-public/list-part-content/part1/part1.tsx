import classNames from "classnames";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { fadeIn } from "src/base/base-temp/fadeIn";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
const data = [
    {
        id: 1,
        label: "label1",
        img: '/images/media.png'
    },
    {
        id: 2,
        label: "label2",
        img: '/images/label2.png'
    },
    {
        id: 3,
        label: "label3",
        img: '/images/label3.png'

    },
    {
        id: 4,
        label: "label4",
        img: '/images/label4.png'
    },
    {
        id: 5,
        label: "label5",
        img: '/images/media.png'
    }

]
export const Part1Container = () => {
    const { t, i18n, ready } = useTranslation("home-public", { keyPrefix: "part1" });
    const [selectCheck, setSelectCheck] = useState(1);
    const [selected, setSelected] = useState(data[0]);

    return <div className="pt-5 md:pt-24 px-4 xl:px-0 w-full flex flex-col items-center max-w-[1200px] self-center">
        <div className="w-[300px] md:w-full justify-center flex flex-row pb-3 lg:pb-[60px]">
            <span className=" text-xl md:text-3xl font-medium text-center">{t("header")}</span>
        </div>
        <div className="flex flex-col lg:flex-row gap-4 md:gap-[40px] lg:gap-[58px]">
            <motion.div
                variants={fadeIn("right", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}>
                <motion.div
                    key={selected ? selected.label : "empty"}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -30, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="w-full aspect-[2/1] bg-gray-50 overflow-hidden flex flex-row items-center justify-center">
                        {selected &&
                            <>
                                {selectCheck === 1 && <img src="/images/image60.png"
                                    className="object-contain w-[400px] lg:w-[650px] flex-none"
                                />}
                                {selectCheck === 2 && <img src="/images/image61.png"
                                    className="object-contain w-[400px] lg:w-[650px] flex-none"
                                />}
                                {selectCheck === 3 && <img src="/images/image62.png"
                                    className="object-contain w-[400px] lg:w-[650px] flex-none"
                                />}
                                {selectCheck === 4 && <img src="/images/image63.png"
                                    className="object-contain w-[400px] lg:w-[650px] flex-none"
                                />}
                                {selectCheck === 5 && <img src="/images/image64.png"
                                    className="object-contain w-[400px] lg:w-[650px] flex-none"
                                />}
                            </>
                        }
                    </div>
                </motion.div>
            </motion.div>
            <motion.div

                variants={fadeIn("left", 0.1)}
                initial="hidden"
                whileInView={"show"}
                viewport={{ once: false, amount: 0.2 }}
            >
                <div className="gap-y-4 lg:gap-y-8 w-full flex flex-col">
                    {data.map((temp, index) =>
                        <div key={index} onClick={() => { setSelectCheck(temp.id); setSelected(temp) }}
                            className="flex flex-row space-x-2 items-start">
                            {selectCheck === temp.id ?
                                <IconBase icon={"complete"} size={"16px"} color={Colors.green[400]} />
                                :
                                <IconBase icon={"complete"} size={"16px"} color={Colors.gray[500]} />
                            }
                            <span className={classNames("cursor-pointer text-lmd lg:text-llg", { "text-green-400": selectCheck === temp.id })} >{t(temp.label)}</span>
                        </div>

                    )}
                </div>

            </motion.div>
        </div>
    </div >

}
