import { IPOS } from "core-model"
import { observer } from "mobx-react"
import { ItemPeople } from "./item-people"
import { ItemPeopleLive } from "./item-people-live"
import { ItemStore } from "./item-store"
interface ItemViewStoreProps {
    item: IPOS
}
export const ItemViewStore = observer(({ item }: ItemViewStoreProps) => {
    return <div className="flex flex-col">
        <ItemStore item={item} />
        <ItemPeople item={item} />
        <ItemPeopleLive item={item} />
    </div>
})