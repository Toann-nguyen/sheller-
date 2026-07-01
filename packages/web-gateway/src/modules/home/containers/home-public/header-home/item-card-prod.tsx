import classNames from "classnames";
import { useNavigate } from "react-router-dom";
import { IconBase } from "web-components";
import { CarouselInTabs } from "../carousel-in-tabs";
interface IProps {
    dataCard: any,
    setSelectMenuTabs: (value: number) => void,
    title: string
    route: string
    setActiveDropdonw: (value: boolean) => void
}

export const ItemCard = ({ dataCard, setSelectMenuTabs, title, route, setActiveDropdonw }: IProps) => {
    const navigate = useNavigate();

    return <div className={classNames("w-[879px] px-[20px] py-6  ",)}>
        <div className=" w-full flex  justify-between ">
            <div onClick={() => { navigate(route); window.scrollTo(0, 0); setActiveDropdonw(false) }} className="space-x-2 flex items-center pb-1">
                <img src="/images/cashier.png" className="w-[28px] h-[28px]" />
                <span className=" font-medium text-3xl text-green-400 ">{title}</span>
            </div>
            <button className="pb-5" onClick={() => setSelectMenuTabs(6)}>  <IconBase icon="close-outline" size={24} /></button>
        </div>
        <div className="w-full flex space-x-[30px] ">
            <div className="w-2/3  border-t border-green-400">
                <div className="w-full grid grid-cols-2  gap-3 pt-3">
                    {dataCard.info.map(item =>
                        <div key={Math.random()}
                            className="w-full flex space-x-2">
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
    </div>
}