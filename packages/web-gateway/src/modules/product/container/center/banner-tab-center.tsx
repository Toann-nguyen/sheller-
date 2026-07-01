import { useTranslation } from "react-i18next"
import { BaseContentBannerTab } from "src/base/base-temp/base-banner-tab"

export const ContentBannerTabProductCenter = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "header" })

    return <BaseContentBannerTab description={t("desc")} header={t("header")} />
}