import { useTranslation } from "react-i18next";
import { BaseSuitable2Prod } from "../../../../base/base-temp/base-suitable2-prod";
import { SuitableProdModel } from "../../../home/components/model/suitable-model";

export const Suitable2ProdUltimate = () => {
    const [t,] = useTranslation("tabs-products", { keyPrefix: "suitables" });
    const data: SuitableProdModel[] = [
        {
            id: 1,
            description: t("desc1")
        },
        {
            id: 2,
            description: t("desc2")
        },

    ]
    return (<BaseSuitable2Prod data={data} />)
}