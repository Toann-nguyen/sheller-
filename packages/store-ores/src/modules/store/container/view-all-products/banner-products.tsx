import { observer } from "mobx-react";
import { BaseCarousel } from "src/base/base-carousel";
import { useListProductsContext } from "src/context/list-product-context";

export const BannerProductsListStore = observer(() => {
    const { data } = useListProductsContext();

    return <div className=" pt-24 w-full flex flex-col px-4  items-center">
        <div className=" w-full max-w-[1200px]">
            <div className="py-4 text-gray-500">
                {data.routing}
            </div>
            <BaseCarousel dataImage={data.image_banner} />
        </div>
    </div>
})