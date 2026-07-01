import { observer } from "mobx-react";
import { StoreHomeContextProvider } from "src/context/store-home-conext";
import { BannerStoreContainer } from "../container/banner-store";
import { ListCategoryStore } from "../container/list-category-store";
import { ListProductStore } from "../container/list-product-store";

export const StoreHomePublicScreen = () => {
    return <StoreHomeContextProvider>
        <StoreScreen />
    </StoreHomeContextProvider>

}

export const StoreScreen = observer(() => {
    return <div className="w-full h-full p-0 overflow-y-auto flex flex-col items-center bg-gray-50">
        <BannerStoreContainer />
        <ListCategoryStore />
        <ListProductStore />
    </div>
})