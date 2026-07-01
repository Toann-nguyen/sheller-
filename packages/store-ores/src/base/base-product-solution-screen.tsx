import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { BaseUseHeaderAndFooterHome } from "./base-header-footer-home";
import { BaseScrollAnimation } from "./base-scroll-animation";
import { TabSolutionContainer } from "./base-tab-solution";
interface IProps {
    header?: string,
    description?: string
    route: string
    title: string
}
export const BaseProductSolutionScreen = ({ header, description, route, title }: IProps) => {
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "products" });
    const navigate = useNavigate();
    const data = [
        {
            id: 1,
            label: t("label1"),
            desc: t("desc1"),
            image: '/images/prod.png'
        },
        {
            id: 2,
            label: t("label2"),
            desc: t("desc1"),
            image: '/images/image58.png'
        },
        {
            id: 3,
            label: t("label3"),
            desc: t("desc1"),
            image: '/images/image35.png'
        },
        {
            id: 4,
            label: t("label4"),
            desc: t("desc1"),
            image: '/images/image40.png'
        },
        {
            id: 5,
            label: t("label5"),
            desc: t("desc1"),
            image: '/images/image44.png'
        },

    ]
    const boxVariant = {
        visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
        hidden: { opacity: 0, scale: 0, }
    };
    const boxVariant1 = {
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
        hidden: { opacity: 0, x: 200, }
    };

    const checkRoute = (id) => {
        if (id === 1) {
            console.log(id);
            navigate("/product/ultimate")
        } else if (id === 2)
            navigate("/product/pos")
        else if (id === 3)
            navigate("/product/telesale")
        else if (id === 4)
            navigate("/product/center")
        else if (id === 5)
            navigate("/product/social")

    }

    return <>
        <BaseUseHeaderAndFooterHome children={<>
            <TabSolutionContainer route={route} title={title} />
            <>
                <div className=" bg-[#058C52] flex flex-col w-full justify-center md:items-center text-white font-medium py-10 md:py-20 space-y-3 md:space-y-6">
                    <BaseScrollAnimation children={<div className=" flex justify-center  w-full lg:w-[1200px] md:px-0 px-4 text-3xl md:text-4xl space-x-1">
                        <span> {t("product")}</span>  <span className=" lowercase"> {title}  </span>
                    </div>} />

                    {description && <BaseScrollAnimation boxVariantCustom={boxVariant1} children={<div className=" text-center w-full lg:w-[1200px] md:px-0 px-4 text-llg  md:text-xl"> <span> {description}</span></div>} />}
                </div>
                <div className=" bg-green-50 pt-5 px-4 md:px-[70px] lg:pt-20 pt:10 w-full flex flex-col justify-center items-center">
                    <div className="w-full max-w-[1200px] flex flex-col justify-center items-center">
                        <div className="w-full flex md:flex-row flex-col space-y-6 md:space-y-0 space-x-0 md:space-x-4 lg:space-x-8">
                            {data.map(item =>
                                <BaseScrollAnimation boxVariantCustom={boxVariant} children={
                                    <div
                                        onClick={() => { checkRoute(item.id) }}
                                        className=" transition-all hover:scale-105 duration-75 hover:shadow-md items-center justify-center flex flex-col space-y-2 p-3 bg-white">
                                        <img src={item.image} className=" w-[178px] h-[121px] object-contain" />
                                        <span className=" cursor-pointer font-medium text-xl">{item.label}</span>
                                        <span className="text-gray-500 text-md">{item.desc}</span>

                                    </div>
                                } />
                            )}
                        </div>
                    </div>
                    <span className=" my-6 lg:my-20 text-gray-500 text-llg md:text-2xl font-medium">{t("contact")}</span>
                </div>
            </>
        </>} />
    </>

}