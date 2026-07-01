import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabProdContainer } from "../../../../base/base-temp/base-tab-prod"
import { ContentTabsProductTelesale } from "../../container/telesale/content-tab-telesale"

export const TabsProductsTelesaleScreen = () => {
    const { t, } = useTranslation("tab-product-telesale", { keyPrefix: "header" })

    return <>
        <TabProdContainer route="product/telesale" title="Telesale" />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentTabsProductTelesale />
    </>
}