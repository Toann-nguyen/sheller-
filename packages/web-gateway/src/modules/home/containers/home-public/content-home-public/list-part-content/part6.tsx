import { useTranslation } from "react-i18next"
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

export const Part6Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part6" })
    const data = [
        {
            id: 1,
            label: t("card1"),
            icon: "company-outline",
            desc: t("desc1")
        },
        {
            id: 2,
            label: t("card2"),
            icon: "pos-outline",
            desc: t("desc2")
        },
        {
            id: 3,
            label: t("card3"),
            icon: "saler-outline",
            desc: t("desc3")
        },
        {
            id: 4,
            label: t("card4"),
            icon: "businesssystem-outline",
            desc: t("desc4")
        },
        {
            id: 5,
            label: t("card5"),
            icon: "hospitat-outline",
            desc: t("desc5")
        },
        {
            id: 6,
            label: t("card6"),
            icon: "education-outline",
            desc: t("desc6")
        },
        {
            id: 7,
            label: t("card7"),
            icon: "service-outline",
            desc: t("desc7")
        },
        {
            id: 8,
            label: t("card8"),
            icon: "contract-outline",
            desc: t("desc8")
        },

    ]
    const boxVariant = {
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
        hidden: { opacity: 0, scale: 0, }
    };
    return <div className="md:py-[80px] py-10 w-full self-center bg-green-50 flex flex-col justify-center items-center">
        <div className="px-4 xl:px-0 w-full flex flex-col justify-center items-center max-w-[1200px] ">
            <span className="text-xl pb-5 md:text-2xl lg:text-3xl font-medium ">{t("header")}</span>
            <div className="pt-6 md:pt-[60px] grid-cols-2 grid md:grid-cols-4 gap-3 md:gap-4 xl:gap-6">
                {data.map((item, index) =>
                    <BaseScrollAnimation key={index} className="" boxVariantCustom={boxVariant} children={
                        <div className="p-4 h-full bg-white flex flex-col rounded-sm hover:drop-shadow-xl">
                            <IconBase icon={item.icon} color={Colors.green[400]} size={60} />
                            <span className="md:text-llg text-md  font-medium lg:text-xl py-3">{item.label}</span>
                            <span className=" text-md text-gray-500 lg:text-lg">{item.desc}</span>
                        </div>
                    } />)}
            </div>
        </div>
    </div>
}
