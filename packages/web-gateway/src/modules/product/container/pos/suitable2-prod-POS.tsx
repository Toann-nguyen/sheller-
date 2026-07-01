import { useTranslation } from "react-i18next";
import { BaseSuitable2Prod } from "../../../../base/base-temp/base-suitable2-prod";
import { SuitableProdModel } from "../../../home/components/model/suitable-model";

export const Suitable2ProdPOS = () => {
    const [t,] = useTranslation("tab-product-pos", { keyPrefix: "suitables" });
    const data: SuitableProdModel[] = [
        {
            id: 1,
            description: t("desc1")
        },
        {
            id: 2,
            description: t("desc2")
        },
        {
            id: 3,
            description: t("desc3")
        },
        {
            id: 4,
            description: t("desc4")
        },
        {
            id: 5,
            description: t("desc5")
        },
        {
            id: 6,
            description: t("desc6")
        },

    ]
    return (<BaseSuitable2Prod data={data} />)
}