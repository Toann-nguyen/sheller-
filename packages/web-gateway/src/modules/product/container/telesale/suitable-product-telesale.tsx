
import { useTranslation } from "react-i18next"

export const SuitableProductsTelesale = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "suitable" })
    const data = [
        {
            id: 1,
            icon: "/images/shops.png",
            label: t("label1")
        },
        {
            id: 2,
            icon: "/images/fastfood.png",
            label: t("label2")
        },
        {
            id: 3,
            icon: "/images/coffeeshop.png",
            label: t("label3")
        },
        {
            id: 4,
            icon: "/images/shops.png",
            label: t("label4")
        },
        {
            id: 5,
            icon: "/images/fastfood.png",
            label: t("label5")
        },
        {
            id: 6,
            icon: "/images/coffeeshop.png",
            label: t("label6")
        },
    ]
    return <div className="mb-10 bg-green-50 w-full flex justify-center">
        <div className=" lg:w-[1200px] lg:px-0 lg:py-20 md:px-[70px] md:py-[60px] py-[30px] w-full flex flex-col px-4 justify-center items-center">
            <span className="lg:pb-[60px] lg:text-[32px] lg:leading-[40px] md:text-3xl md:pb-10 pb-[30px] font-medium text-xl">{t("header")}</span>
            <div className="lg:gap-8 md:gap-4 grid grid-cols-3 w-full gap-3">
                {data.map((item => (
                    <div className="lg:space-y-5 lg:p-[30px] md:p-5  hover:drop-shadow-lg px-2.5 py-3 flex flex-1 flex-col  items-center space-y-3 bg-white">
                        <img src={item.icon} className="lg:w-[120px] lg:h-[120px] md:w-[70px] md:h-[70px] w-[44px] h-[44px]" />
                        <span className="lg:text-lxl md:text-lg text-xs font-medium">{item.label} </span>
                    </div>
                )))}
            </div>
        </div>
    </div>

}