import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { ItemViewStore } from "../../components/camera-ai/item-view-store";

export const ListStore = observer(() => {
    const { cacheStore } = useCoreStores();
    return <div className="w-full h-full">
        {cacheStore.listPOSAddress.map((item, index) =>
            <ItemViewStore item={item} key={index} />
        )}
    </div>
})