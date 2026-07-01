import { ProductDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useParams } from "react-router-dom";
import { HeaderProductDetail } from "../components/product-detail/header-product-detail";
import { TabsProductDetail } from "../containers/product-detail/tabs-product-detail";

export const ProductDetail = observer(() => {
    let { id } = useParams();
    return (
        <ProductDetailProvider idProduct={id}>
            <div className="flex flex-col gap-3 w-full h-full overflow-y-auto text-gray-900">
                <HeaderProductDetail />
                <TabsProductDetail />
            </div>
        </ProductDetailProvider>
    )
}
)