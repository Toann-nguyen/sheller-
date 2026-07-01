
import classNames from "classnames";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface IProps {
    route: string
    title: string
}

export const TabProdContainer = ({ route, title }: IProps) => {
    const [indexTab, setActiveIndex] = useState<number>(1);
    const [t,] = useTranslation("tab-product-pos", { keyPrefix: "header" });
    const navigate = useNavigate()
    const data = [
        {
            id: 1,
            label: t("introduce")
        },
        {
            id: 2,
            label: t("price_list")
        },
        {
            id: 3,
            label: t("suport")
        },

    ]
    const checkRoute = (id) => {
        if (id === 1) {
            navigate(`/${route}`)
        }
        if (id === 2) {
            navigate(`/${route}/price`)
        }
        if (id === 3) {
            navigate(`/${route}/support`)
        }

        scrollTo(0, 0)

    }
    const checkLocation = () => {
        if (location.pathname == `/${route}`) {
            setActiveIndex(1)
        } else if (location.pathname == `/${route}/price`) {
            setActiveIndex(2)
        } else if (location.pathname == `/${route}/support`) {
            setActiveIndex(3)
        }
    }

    useEffect(() => {
        checkLocation()
    }, [indexTab])

    return (
        <div className="z-20  bg-[#058C52] w-full flex   h-[66px] lg:h-[56px] drop-shadow-lg lg:justify-center">
            <div className=" w-full flex justify-center px-4 md:px-[70px]">
               <div className=" w-full text-white   flex flex-col justify-between md:flex-row   lg:w-[1200px] ">
                <button className=" text-start whitespace-nowrap hover:underline underline-offset-2  text-xl md:text-llg lg:text-lxl" onClick={() => navigate(`/${route}`)}>{title}</button>
                <div className={classNames("  w-full flex  space-x-[25px]   pb-2 md:pb-0 md:justify-end", {})} >
                    {data.map(temp => (<button className={classNames("  text-lxs text-gray-300 hover:underline underline-offset-2 md:text-md",
                        { " text-white": temp.id === indexTab })}
                        onClick={() => {
                            setActiveIndex(temp.id);
                            checkRoute(temp.id);
                            checkLocation()
                        }}>{temp.label}</button>))}
                </div> 
            </div>
               
            </div>  
        </div>
    );
};
