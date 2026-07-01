import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabProdContainer } from "../../../../base/base-temp/base-tab-prod"
import { ContentTabsProductPOS } from "../../container/pos/content-tab"

export const TabsProductsPOSScreen = () => {
    const { t, } = useTranslation("tab-product-pos", { keyPrefix: "header" })
    return <>
        <TabProdContainer route="product/pos" title="POS" />
        <BaseContentBannerTab description={t("desc")} header={t("pos_tea")} />
        <ContentTabsProductPOS />
    </>

}