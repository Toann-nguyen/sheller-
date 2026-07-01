import { observer } from "mobx-react";
import { FilterProduct } from "src/modules/chat/components/chat/create-order/filter-product";
import { Products } from "src/modules/chat/components/chat/create-order/products";
interface IProps {
    contextProduct: any;
}
export const ListProductContainer = observer(({ contextProduct }: IProps) => {

    return <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
        <FilterProduct context={contextProduct} />
        <Products context={contextProduct} />
    </div>
})