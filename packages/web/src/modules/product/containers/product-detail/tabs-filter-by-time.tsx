import { StatisticalProductDetailContextProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { PieChartProductDetail } from "../../components/product-detail/pie-chart-product-detail";
import { SaleChartProductDetail } from "../../components/product-detail/sale-chart-product-detail";
import { SortDateProductDetail } from "../../components/product-detail/sort-date-product-detail";

export const TabFilterByTime = observer(() => {
    const { t, } = useTranslation("product", { keyPrefix: "detail" });
    
    const pathNames = useLocation().pathname;
    const productId = pathNames.split("/").pop()
    return (
        <StatisticalProductDetailContextProvider product_id={Number(productId)}>
            <SortDateProductDetail />
            <div className="flex m-3 gap-3">
                <PieChartProductDetail />
                <SaleChartProductDetail />
            </div>
        </StatisticalProductDetailContextProvider>
    )
})