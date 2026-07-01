import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabProdContainer } from "../../../../base/base-temp/base-tab-prod"
import { ContentTabsProductCenter } from "../../container/center/content-tab-center"

export const TabsProductsCenterScreen = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "header" })

    return (<>

        <TabProdContainer route="product/center" title="Center" />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentTabsProductCenter />
    </>)
}