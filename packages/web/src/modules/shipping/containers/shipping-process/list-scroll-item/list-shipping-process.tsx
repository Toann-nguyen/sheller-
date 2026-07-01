import { observer } from "mobx-react"
import { IItemSort } from "web-container"
import { FilterAdvance } from "../filter/filter-advance"
import { FilterTollForItemWaitingPick } from "../filter/filter-tool-for-item-wating-pick"
import { ListPackageShipping } from "./list-package-shipping"

interface Iprops {
    dataSort: IItemSort[]
    context?: any
}


export const ListShippingProcess = observer(({ dataSort, context }: Iprops) => {
    return (
        <div className="w-full h-full flex flex-col">
            <FilterAdvance
                dataSort={dataSort}
                context={context}
            />
            <FilterTollForItemWaitingPick
                context={context}
            />
            <ListPackageShipping
                context={context}
            />
        </div>
    )
})