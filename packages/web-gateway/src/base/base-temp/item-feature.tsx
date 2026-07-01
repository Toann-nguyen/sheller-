import classNames from "classnames";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";


export const ItemFeature = ({ item }) => {
    const [t,] = useTranslation("home-public", { keyPrefix: "part2" })


    return <div className=" group2 hover:bg-gray-50  md:flex-col md:space-x-0  flex-col lg:flex-row w-full flex justify-start items-start lg:space-x-10">
        <div className={classNames(` group2-hover:text-white group2-hover:visible  lg:justify-start md:p-4 lg:pt-4  md:justify-between md:flex-row md:w-full md:h-full flex-row space-x-1 w-full  p-4 lg:w-[387px]  flex lg:flex-col lg:p-5 rounded-sm`,
            { "text-blue-500 bg-blue-50   group2-hover:bg-blue-300 ": item.color_hover == "blue" },
            { "text-[#058C52] bg-[#F2F8F5]   group2-hover:bg-green-300 ": item.color_hover == "green" },
            { "text-[#574191] bg-purple-50   group2-hover:bg-purple-300 ": item.color_hover == "purple" },
            { "text-[#ED6E33] bg-orange-50   group2-hover:bg-orange-300 ": item.color_hover == "orange" },
        )} >
            <span className="text-xl md:text-2xl  font-medium"> {item.title} </span>
        </div>
        <div className={classNames(" max-lg:px-2 py-4  w-full border-x border-b  gap-3 max-w-[813px] grid lg:gap-5 md:py-0 md:border-none md:my-5 grid-cols-2 md:grid-cols-3   md:gap-2 ",
        )}>
            {item.info.slice(0, 6).map((temp, index) => (<div key={index} className="flex  w-full text-llg items-center ">
                <div className="max-md:hidden">
                    <IconBase icon={temp.icon} size={"20px"} color={temp.color} />
                </div>
                <div className="md:hidden">
                    <IconBase icon={temp.icon} size={"16px"} color={temp.color} />
                </div>
                <span className=" pl-2 text-lxs md:text-lmd">{temp.desc}</span>
            </div>
            ))}
        </div>
    </div>
}