import { useTranslation } from "react-i18next";
import { ItemFeatureModel } from "../modules/home/components/model/item-feature-model";
import { BaseScrollAnimation } from "./base-scroll-animation";
import { ItemFeature } from "./item-feature";
interface IProps {
    data: ItemFeatureModel[];
    header?: string;
}
export const FeatureTabProduct = ({ data, header }: IProps) => {
    const { t, } = useTranslation("tabs-products", { keyPrefix: "feature" })

    return <div className="w-full flex justify-center px-4 md:px-[70px]">
        <div className="  md:py-10 max-w-[1200px] w-full  py-5 flex flex-col justify-center items-center lg:py-20">
            <BaseScrollAnimation children={<span className="text-xl md:text-3xl font-medium">{t("header") || header}</span>} />
            <div className=" md:pt-10 pt-5  w-full md:flex md:flex-col space-y-10">
                {data.map((item, index) => <ItemFeature item={item} key={index} />)}
            </div>
        </div>
    </div>
}