import { useTranslation } from "react-i18next";
import { BaseSuportContainer } from "src/base/base-temp/base-suport";
import { TabProdContainer } from "src/base/base-temp/base-tab-prod";


export const SuportUltimateScreen = () => {
    const [t,] = useTranslation("tabs-products", { keyPrefix: "suport" });

    return <>
        <TabProdContainer route="product/ultimate" title="Ultimate" />
        <BaseSuportContainer app={t("app_Ultimate")} header={t("header")!} />
    </>
}