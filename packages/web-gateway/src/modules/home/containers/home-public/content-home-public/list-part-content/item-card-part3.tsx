import classNames from "classnames";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IconBase } from "web-components";


export const ItemCardPart3 = ({ item }) => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part3" })
    const navigate = useNavigate();
    const checkRoute = (id) => {
        if (id === 1) {
            navigate("/product/ultimate");
        } else if (id === 2) {
            navigate("/product/telesale");
        } else if (id === 3) {
            navigate("/product/center");
        } else if (id === 4) {
            navigate("/product/pos");
        } else {
            navigate("/product/social");
        }
        window.scrollTo(0, 0)
    };

    let hoverBGColor = "";
    let textHover = "";
    if (item.color == "green") {
        hoverBGColor = "group2-hover:bg-green-300"
        textHover = "hover:text-green-400 bg-green-400"
    }
    if (item.color == "purple") {
        hoverBGColor = "group2-hover:bg-purple-300"
        textHover = "hover:text-purple-400 bg-purple-400"
    }
    if (item.color == "blue") {
        hoverBGColor = "group2-hover:bg-blue-300 "
        textHover = "hover:text-blue-400 bg-blue-400"
    }
    if (item.color == "orange") {
        hoverBGColor = "group2-hover:bg-orange-300"
        textHover = "hover:text-orange-400 bg-orange-400"
    }

    return <div className={` group2 hover:bg-gray-50 border lg:border-none 
    w-full flex flex-col lg:flex-row`}>
        <div className={classNames(`text-${item.color}-400 bg-${item.color}-50 group2-hover:text-white
        flex flex-row justify-between p-4 space-x-2.5 lg:w-[387px] md:flex-none `,
            // { " text-purple-400 group2-hover:bg-purple-300": item.color == "purple" }
        ) + hoverBGColor} >
            <div className="flex flex-col space-y-1">
                <span onClick={() => checkRoute(item.id)}
                    className={classNames(`hover:underline text-xl lg:text-2xl font-medium cursor-pointer`)} > {item.title} </span>
                <span className="text-md">{item.desc}</span>
            </div>

            <button className={classNames(`hover:bg-white flex-none px-3 h-8 text-white py-1 rounded-sm `)
                + textHover} onClick={() => checkRoute(item.id)}
            >
                <span>{t("see_detail")}</span>
            </button>
        </div>

        <div className={classNames("p-4 grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-x-5 gap-y-2",
        )}
        >
            {item.info.map(temp =>
                <div key={Math.random()}
                    className=" flex flex-row hover:text-green-400 space-x-2 ">
                    <div className="hidden md:block transition-all transform hover:scale-110">
                        <IconBase icon={temp.icon} size={"44px"} color={temp.color} />
                    </div>
                    <div className="block md:hidden">
                        <IconBase icon={temp.icon} size={"24px"} color={temp.color} />
                    </div>

                    <div className="flex flex-col">
                        <span className="text-md md:text-lxl font-medium">{temp.label}</span>
                        <span className="text-lxs text-gray-500 ">{temp.desc}</span>
                    </div>
                </div>
            )}
        </div>

    </div>
}