
import classNames from "classnames";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

interface IProps {
    route: string
    title: string
}

export const TabSolutionContainer = ({ route, title }: IProps) => {
    const [indexTab, setActiveIndex] = useState<number>(1);
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "header" })
    const navigate = useNavigate()
    const data = [
        {
            id: 1,
            label: t("introduce")
        },
        {
            id: 2,
            label: t("product")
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
            navigate(`/${route}/product`)
        }
        if (id === 3) {
            navigate(`/${route}/support`)
        }

        scrollTo(0, 0)

    }
    const checkLocation = () => {
        if (location.pathname == `/${route}`) {
            setActiveIndex(1)
        } else if (location.pathname == `/${route}/product`) {
            setActiveIndex(2)
        } else if (location.pathname == `/${route}/support`) {
            setActiveIndex(3)
        }
    }

    useEffect(() => {
        checkLocation()
    }, [indexTab])

    return (
        <div className=" z-20 bg-[#058C52] w-full flex  lg:justify-center lg:h-[56px] h-14 drop-shadow-lg md:px-[70px] px-4">
            <div className=" w-full text-white max-w-[1200px]   lg:px-0 flex flex-col md:flex-row md:justify-between ">
                <button className=" text-start whitespace-nowrap hover:underline underline-offset-2 md:text-llg text-xl" onClick={() => navigate(`/${route}`)}>{title}</button>
                <div className={classNames("  w-full flex md:justify-end md:space-x-5 space-x-4 pt-2", {})} >
                    {data.map(temp => (<button className={classNames(" md:text-llg text-lxs text-gray-300 hover:underline underline-offset-2",
                        { " text-white": temp.id === indexTab })}
                        onClick={() => {
                            setActiveIndex(temp.id);
                            checkRoute(temp.id);
                            checkLocation()
                        }}>{temp.label}</button>))}
                </div>
            </div>
        </div>
    );
};
