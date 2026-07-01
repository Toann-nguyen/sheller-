import { observer } from "mobx-react";
import { FilterProduct } from "../create-agency-step-2/list-products/filter-product/filter-product";
import { ItemProductStep3 } from "./item-product-step-3";
import { CreateAgencyDistributionContext, useCreateAgencyDistributionContext } from "core-modules";
import { FilterProductStep3 } from "./filter-products-step-3";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";


export const ListProductContainerStep3 = observer(() => {
    const { data, paginatedProducts } = useCreateAgencyDistributionContext();
    console.log("ListProduc", data.products)
    const [t] = useTranslation('distribution-agency')

    return <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
        <FilterProductStep3 />
        <div className="flex flex-col">
            {paginatedProducts && paginatedProducts.map(item => (<ItemProductStep3 item={item} />))}
        </div>

    </div>
})