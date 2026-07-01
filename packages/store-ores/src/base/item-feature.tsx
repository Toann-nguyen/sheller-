import classNames from "classnames";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { BaseScrollAnimation } from "./base-scroll-animation";


export const ItemFeature = ({ item }) => {
    const [t,] = useTranslation("home-public", { keyPrefix: "part2" })


    return <div className=" group2 hover:bg-gray-50  md:flex-col md:space-x-0  flex-col lg:flex-row w-full flex justify-start items-start lg:space-x-10">
        <div className={classNames(` group2-hover:text-white group2-hover:visible  lg:justify-start md:p-4 lg:pt-4  md:justify-between md:flex-row md:w-full md:h-full flex-row space-x-1 w-full  p-4 lg:w-[387px]  flex lg:flex-col lg:p-5 rounded-sm`,
            { "text-blue-500 bg-blue-50   group2-hover:bg-blue-300 ": item.color_hover == "blue" },
            { "text-[#058C52] bg-[#F2F8F5]   group2-hover:bg-green-300 ": item.color_hover == "green" },
            { "text-[#574191] bg-purple-50   group2-hover:bg-purple-300 ": item.color_hover == "purple" },
            { "text-[#ED6E33] bg-orange-50   group2-hover:bg-orange-300 ": item.color_hover == "orange" },
        )} >
            <BaseScrollAnimation children={<span className="text-xl md:text-2xl  font-medium"> {item.title} </span>} />
        </div>
        <div className={classNames(" py-4  w-full border-x border-b  gap-3 max-w-[813px] grid lg:gap-5 md:py-0 md:border-none md:my-5 grid-cols-2 md:grid-cols-3   md:gap-2 ",
        )}>
            {[...item.info.slice(0, 5), {
                desc: <div className=" flex items-center cursor-pointer hover:underline underline-offset-2 decoration-blue-500 ">
                    <div className="max-md:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 20 20" fill="none">
                            <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#1E54B7" />
                            <path d="M7.74167 13.2333L10.975 9.99998L7.74167 6.76665C7.41667 6.44165 7.41667 5.91665 7.74167 5.59165C8.06667 5.26665 8.59167 5.26665 8.91667 5.59165L12.7417 9.41665C13.0667 9.74165 13.0667 10.2667 12.7417 10.5917L8.91667 14.4166C8.59167 14.7416 8.06667 14.7416 7.74167 14.4166C7.42501 14.0916 7.41667 13.5583 7.74167 13.2333Z" fill="#1E54B7" />
                        </svg>
                    </div>
                    <div className=" md:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 20 20" fill="none">
                            <rect x="0.5" y="0.5" width="19" height="19" rx="9.5" stroke="#1E54B7" />
                            <path d="M7.74167 13.2333L10.975 9.99998L7.74167 6.76665C7.41667 6.44165 7.41667 5.91665 7.74167 5.59165C8.06667 5.26665 8.59167 5.26665 8.91667 5.59165L12.7417 9.41665C13.0667 9.74165 13.0667 10.2667 12.7417 10.5917L8.91667 14.4166C8.59167 14.7416 8.06667 14.7416 7.74167 14.4166C7.42501 14.0916 7.41667 13.5583 7.74167 13.2333Z" fill="#1E54B7" />
                        </svg>
                    </div>

                    <span className=" ml-1 text-blue-500 md:text-llg ">{t("see_more")} </span>
                </div>
            }].map((temp, index) => (
                <BaseScrollAnimation key={index} className="w-full" children={
                    <div className="flex  w-full text-llg items-end space-x-1">
                        <div className="max-md:hidden">
                            <IconBase icon={temp.icon} size={"20px"} color={temp.color} />
                        </div>
                        <div className="md:hidden">
                            <IconBase icon={temp.icon} size={"16px"} color={temp.color} />
                        </div>
                        <span className=" text-lxs md:text-lmd">{temp.desc}</span>
                    </div>
                } />
            ))}
        </div>
    </div>
}