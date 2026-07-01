import { useTranslation } from "react-i18next"
import { BaseScrollAnimation } from "src/base/base-temp/base-scroll-animation"

export const SuitableProductsCenterContainer = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "suitables" })

    return <div className="mb-10 bg-green-50 w-full flex justify-center">
        <div className=" lg:w-[1200px] lg:px-0 lg:py-20 md:px-[70px] md:py-[60px] py-[30px] w-full flex flex-col px-4 justify-center items-center">
            <span className="lg:pb-[60px] lg:text-[32px] lg:leading-[40px] md:text-3xl  font-medium text-xl">{t("header")}</span>
            <div className="md:pt-10 pt-[30px] w-full lg:space-x-10 flex">
                <img src="/images/img3.png" className=" hidden w-1/2 lg:block object-cover" />
                <div className="w-full flex flex-col">
                    <BaseScrollAnimation children={<span className=" md:text-2xl font-medium">{t("label1")}</span>} />
                    <span className="md:pt-6 pt-2 md:text-md text-xs">{t("desc1")}</span>
                </div>
            </div>
            <div className="pt-5 md:pt-10 lg:pt-[100px] w-full space-x-10 flex">
                <div className="w-full flex flex-col">
                    <BaseScrollAnimation children={<span className=" md:text-2xl font-medium">{t("label2")}</span>} />
                    <span className="md:pt-6 pt-2 md:text-md text-xs">{t("desc2")}</span>
                </div>
                <img src="/images/img2.png" className=" hidden lg:block object-cover" />
            </div>
        </div>
    </div>
}