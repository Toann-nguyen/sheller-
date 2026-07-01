import { ShippingQuotesContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { IItemSort } from "web-container";
import { FilterAdvance } from "./filter-advance";
import { FilterForItemReady } from "./filter-tool-for-items-ready";
import { LayoutItemForQouting } from "./layout-item-and-quoting-action";
import { ListScrollToolbar } from "./list-scroll-tool-bar";

interface Iprops {
    dataSort: IItemSort[]
    label: string
    context?: any
}

export const ListScrollitemReady = observer((props: Iprops) => {
    const { filter, onRefresh, isShowFilter, setShowFilter } = useContext(props.context) as ShippingQuotesContextType

    return (
        <div className="w-full h-full flex flex-col">
            <FilterAdvance dataSort={props.dataSort} />
            <FilterForItemReady />
            <ListScrollToolbar label={props.label} />
            <LayoutItemForQouting />
        </div>
    )
})