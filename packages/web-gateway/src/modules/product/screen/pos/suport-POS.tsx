import { useTranslation } from "react-i18next";
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen";

export const SuportPOSScreen = () => {
    const [t,] = useTranslation("tab-product-pos", { keyPrefix: "suport" });

    return <SuportScreenContainer route={"product/pos"} app="POS" title={"POS"} />
}