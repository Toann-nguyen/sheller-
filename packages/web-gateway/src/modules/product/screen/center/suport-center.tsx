import { useTranslation } from "react-i18next";
import { SuportScreenContainer } from "../../../../base/base-temp/base-suport-csreen";

export const SuportCenterScreen = () => {
    const [t,] = useTranslation("tab-product-center", { keyPrefix: "suport" });

    return <SuportScreenContainer route={"product/center"} app="Center" title={"Center"} />
}