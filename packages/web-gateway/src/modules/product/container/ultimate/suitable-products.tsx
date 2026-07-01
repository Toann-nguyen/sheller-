import { useTranslation } from "react-i18next"

export const SuitableProducts = () => {
    const { t, } = useTranslation("tabs-products", { keyPrefix: "suitable_product" })
    const data = [
        {
            id: 1,
            icon: "/images/company.png",
            label: t("label1")
        },
        {
            id: 2,
            icon: "/images/channel.png",
            label: t("label2")
        },
        {
            id: 3,
            icon: "/images/customercare.png",
            label: t("label3")
        },
    ]
    return <div className="mb-10 bg-green-50 w-full flex justify-center">
        <div className=" lg:w-[1200px] lg:px-0 lg:py-20 md:px-[70px] md:py-[60px] py-[30px] w-full flex flex-col px-4 justify-center items-center">
            <span className="lg:pb-[60px] lg:text-[32px] lg:leading-[40px] md:text-3xl md:pb-10 pb-[30px] font-medium text-xl">{t("header")}</span>
            <div className="lg:space-x-8 md:space-x-4 grid grid-cols-3 w-full space-x-3">
                {data.map((item => (
                    <div className="lg:space-y-5 lg:p-[30px] md:p-5  hover:drop-shadow-lg px-2.5 py-3 flex flex-1 flex-col  items-center space-y-3 bg-white">
                        <img src={item.icon} className="lg:w-[120px] lg:h-[120px] md:w-[50px] md:h-[50px] w-10 h-10" />
                        <span className="lg:text-lxl md:text-lg text-xs">{item.label} </span>
                    </div>
                )))}
            </div>

        </div>
    </div>

}