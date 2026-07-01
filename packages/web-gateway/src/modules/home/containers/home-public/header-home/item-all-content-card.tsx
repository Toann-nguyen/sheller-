import classNames from "classnames"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemCard } from "./item-card-prod"
interface IProps {
    selectTabs: any
    setSelectMenuTabs: (value: number) => void
    dataCard: any
    title: string
    route: string
    indexTab: number;
    setActiveDropdonw: (value: boolean) => void

}
export const ItemAllContentCard = ({ setSelectMenuTabs, selectTabs, dataCard, title, route, indexTab, setActiveDropdonw }: IProps) => {

    return <div className={classNames("overflow-hidden w-20  transition-all duration-[1000ms] border-r border-green-400",
        { "w-[879px]": selectTabs === indexTab },
        // { "  border-none": indexTab === 5}
    )} >
        <div onClick={() => setSelectMenuTabs(indexTab)} className={classNames("w-20 px-3.5 py-5 flex flex-col  items-center  h-full border-r border-green-400",
            { "hidden": selectTabs === indexTab })}>
            <button ><IconBase icon="arrowright" color={Colors.green[500]} /> </button>
            <div className="w-full h-full flex flex-col justify-end items-center">
                <span className={classNames(" mb-10 transform -rotate-90 whitespace-nowrap  font-medium text-2xl text-green-400",
                    { "mb-10": indexTab == 2 },
                    { "mb-6": indexTab == 1 },
                    { "mb-8": indexTab == 3 },
                    { "mb-14": indexTab == 4 },
                )}>{title}</span>
                <img src="/images/cashier-vertical.png" className="w-[28px] h-[28px]" />
            </div>
        </div>
        {selectTabs == indexTab && <ItemCard setActiveDropdonw={setActiveDropdonw} dataCard={dataCard} title={title} route={route} setSelectMenuTabs={setSelectMenuTabs} />}
    </div>
}