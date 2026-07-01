import classNames from "classnames";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { CarouselInTabs } from "../carousel-in-tabs";
interface IProps {
    selectTabs: number
    setSelectMenuTabs: (value: number) => void
    dataCard: any;
    route: string
    title: string
    indexTab: number
    icon: string
    icon_vertical: string
}

export const ItemCardSolution = ({ icon_vertical, selectTabs, setSelectMenuTabs, dataCard, route, title, indexTab, icon }: IProps) => {
    const navigate = useNavigate();

    return <div className={classNames("overflow-hidden w-20  transition-all duration-[1000ms] border-r border-green-400",
        { "w-[960px]": selectTabs === indexTab },)} >
        {selectTabs === indexTab && <div className={classNames("w-[960px] px-[30px] py-6 border-r border-green-400 ")}>
            <div className=" w-full flex  justify-between ">
                <div onClick={() => { navigate(route); window.scrollTo(0, 0) }} className="space-x-2 flex items-center pb-1">
                    <img src={icon} className= "w-[28px] h-[28px]" />
                    <span className=" font-medium text-3xl text-green-400 ">{title}</span>
                </div>
                <button className=" pb-5" onClick={() => setSelectMenuTabs(5)}> <IconBase icon="close-outline" size={24} /></button>
            </div>
            <div className="w-full flex space-x-[30px] ">
                <div className="w-2/3  border-t border-green-400">
                    <div className="w-full grid grid-cols-2  gap-3 pt-3">
                        {dataCard.info.map(item =>
                            <div className="w-full flex space-x-2">
                                <IconBase icon={item.icon} size={"24px"} color={item.color} />
                                <div className="w-full flex flex-col">
                                    <span className="text-llg font-medium text-start">{item.label}</span>
                                    <span className="text-start text-md text-gray-500">{item.desc}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="w-1/3 ">
                    <CarouselInTabs />
                </div>
            </div>
        </div>}

        <div onClick={() => setSelectMenuTabs(indexTab)}
            className={classNames("w-20 px-3.5 py-5 flex flex-col  items-center  h-full border-r border-green-400",
                { "hidden": selectTabs === indexTab })}
        >
            <button><IconBase icon="arrowright" color={Colors.green[500]} /> </button>
            <div className=" h-full flex flex-col justify-end items-center ">
                <span className={classNames("  transform -rotate-90 whitespace-nowrap  font-medium text-2xl text-green-400",
                    { "pl-[200px]": indexTab === 0 },
                    { "pl-[100px]": indexTab === 1 },
                    { "pl-[190px]": indexTab === 2 },
                    { "pl-[140px]": indexTab === 3 },
                    { "pl-[180px]": indexTab === 4 },
                )} >{title}</span>
                <img src={icon_vertical} className=" mr-3 w-[28px] h-[28px]" />
            </div>
        </div>

    </div>
}