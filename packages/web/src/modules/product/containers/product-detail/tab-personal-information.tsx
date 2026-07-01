import { WarehouseProductContext, WarehouseProductProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { ListClassificationProductDetail } from "./list-classification-product-detail";
import { ListDescriptionProductDetail } from "./list-description-product-detail";
import { ListInformationProductDetail } from "./list-information-product-detail";
import { ListSpecializationProductDetail } from "./list-specialization-product-detail";
import { ListUnitProductDetail } from "./list-unit-product-detail";
import { StatisticalProductDetail } from "./statistical-product-detail";
import { TableSpecificationPackagingProductDetail } from "./table-specification-packaging-product-detail";
import { TabsWareHouseProductDetail } from "./tabs-ware-house-product-detail";


export const TabPersonalInformation = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    const [openModalShowAllSupplier, setOpenModalShowAllSupplier] = useState(false);
    const { id } = useParams()


    return (
        <>
            <div className="flex flex-col gap-3">
                <div className="mx-3 mt-3 border border-gray-100">
                    <ListInformationProductDetail />
                </div>
                <div className="mx-3 border border-gray-100">
                    <StatisticalProductDetail />
                </div>
                <WarehouseProductProvider idProduct={Number(id)}>
                    <TabsWareHouseProductDetail context={WarehouseProductContext} />
                </WarehouseProductProvider>
                <ListUnitProductDetail />
                <TableSpecificationPackagingProductDetail />
                <ListClassificationProductDetail />
                <ListSpecializationProductDetail />
                <ListDescriptionProductDetail />
            </div>
        </>
    )
}
)