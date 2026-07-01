import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    data: any
    title: string
    route: string
    selectedTab: string

}

export const ContentTabPart2 = ({ selectedTab, data, title, route }: IProps) => {
    const { t, i18n, ready } = useTranslation("home-public", { keyPrefix: "part2" })
    const navigate = useNavigate()

    return <motion.div
        key={selectedTab}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -10, opacity: 0 }}
        transition={{ duration: 0.5 }}
    >
        <div className="flex flex-row gap-0 md:gap-6 lg:gap-[60px]">
            <img src={data.image} className="hidden md:block object-cover w-0 lg:w-[560px] md:w-[280px] md:h-[422px]" />
            <div className="w-full flex-col flex pt-[5px]">
                <span className=" md:pb-10 md:text-xl text-llg w-full font-medium lg:text-2xl">{title} </span>
                <div className="py-3 space-y-3  flex flex-col pb-3 ">
                    {data.checkDone.map(temp => <div key={Math.random()} className="text-md w-full flex space-x-4 items-center text-gray-700 lg:text-llg">
                        <IconBase icon={"complete"} size={"18px"} color={Colors.green[500]} />
                        <span>{t(temp.label)}</span>
                    </div>)}
                </div>
                <button onClick={() => { navigate(route); window.scrollTo(0, 0) }} className=" hover:bg-orange-300 bg-orange-400 text-white max-md:text-lmd max-md:w-24 max-md:px-3 max-md:py-2 max-md:mt-2 mt-10 text-start  w-40 rounded-sm  px-9 py-[10px] font-medium  text-xl  whitespace-nowrap ">{t("see_more")}</button>
            </div>
        </div>

    </motion.div>
}