import { useTranslation } from "react-i18next"
import { SuitableProdModel } from "../../modules/home/components/model/suitable-model"
import { BaseScrollAnimation } from "./base-scroll-animation"
interface IProps {
    data: SuitableProdModel[]
    header?: string
}

export const BaseSuitable2Prod = ({ data, header }: IProps) => {
    const [t,] = useTranslation("tab-product-telesale", { keyPrefix: "suitable" });
    const boxVariant = {
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, y: 50, }
    };

    return (
        <div className=" mb-10  flex justify-center items-center py-5 md:py-10 lg:py-20 w-full  px-4 md:px-[70px]">
            <div className=" max-w-[1200px] w-full flex flex-col md:space-x-10 justify-center items-center  ">
                <span className="font-medium text-xl md:text-3xl">{header || t("header")}</span>
                <div className=" pt-5 w-full flex flex-col space-x-10  md:flex-row">
                    <div className=" w-full md:w-1/2 flex items-center justify-center">
                        <img src="/images/image35.png" className=" w-[400px] md:w-full object-contain" />
                    </div>
                    <div className=" md:w-1/2 md:text-start text-center ">
                        <div className=" text-start pt-3 md:pt-5 w-full flex-col flex space-y-5 text-lxs md:text-llg">
                            <ul className=' text-start pt-3 md:pt-5 w-full flex-col flex space-y-5 text-lxs md:text-llg'>
                                {data.map(item =>
                                    <BaseScrollAnimation boxVariantCustom={boxVariant} children={
                                        <li className="list-disc"> {item.description}</li>
                                    } />)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}