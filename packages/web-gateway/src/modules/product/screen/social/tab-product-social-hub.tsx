import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"
import { TabProdContainer } from "../../../../base/base-temp/base-tab-prod"
import { ContentProductSocialHub } from "../../container/social/content-tab-social-hub"

export const TabProductSocialHubScreen = () => {
    const { t, } = useTranslation("tab-product-social-hub", { keyPrefix: "header" })

    return <>
        <TabProdContainer route={"product/social"} title={"Social Hub"} />
        <BaseContentBannerTab description={t("desc")} header={t("header")} />
        <ContentProductSocialHub />
    </>

}