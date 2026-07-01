import { useTranslation } from "react-i18next"
import { BasePriceListScreen } from "../../../../base/base-temp/base-price-list-prod-screen"
import { PriceListProdModel } from "../../../home/components/model/price-list-model"

export const PriceListPOSScreen = () => {
    const [t,] = useTranslation("tab-product-pos", { keyPrefix: "price_list" })
    const data: PriceListProdModel[] = [
        {
            id: 1,
            header: t("Standard"),
            price_real: 30000,
            price_sale: 30000,
            info: [
                {
                    id: 1,
                    title: t("feature"),
                    check: [
                        {
                            id: 1,
                            description: t("s_desc1"),
                        },
                        {
                            id: 2,
                            description: t("s_desc2"),
                        },
                        {
                            id: 3,
                            description: t("s_desc3"),
                        },
                        {
                            id: 4,
                            description: t("s_desc4"),
                        },
                        {
                            id: 5,
                            description: t("s_desc5"),
                        },
                    ],
                },
            ]
        },
        {
            id: 2,
            header: t("Profesional"),
            price_real: 120000,
            price_sale: 108000,
            info: [
                {
                    id: 1,
                    title: t("feature"),
                    check: [
                        {
                            id: 1,
                            description: t("p_desc1"),
                        },
                        {
                            id: 2,
                            description: t("p_desc2"),
                        },
                        {
                            id: 3,
                            description: t("p_desc3"),
                        },
                        {
                            id: 4,
                            description: t("p_desc4"),
                        },
                    ]
                },
            ]
        },
        {
            id: 3,
            header: t("Enterprise"),
            price_real: 210000,
            price_sale: 189000,
            info: [
                {
                    id: 1,
                    title: t("feature"),
                    check: [
                        {
                            id: 1,
                            description: t("e_desc1")
                        },
                        {
                            id: 2,
                            description: t("e_desc2")
                        }
                    ],
                },

            ]
        }
    ]
    return <BasePriceListScreen data={data} route="product/pos" title="POS" description={t("desc")} />
}