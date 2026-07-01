import { useTranslation } from "react-i18next"
import { BasePriceListScreen } from "../../../../base/base-temp/base-price-list-prod-screen"
import { PriceListProdModel } from "../../../home/components/model/price-list-model"

export const PriceListTelesaleScreen = () => {
    const [t,] = useTranslation("tab-product-telesale", { keyPrefix: "price_list" })
    const data: PriceListProdModel[] = [
        {
            id: 1,
            header: t("Standard"),
            price_real: 99000,
            price_sale: 79000,
            use_max: t("use_max_five")!,
            info: [
                {
                    id: 1,
                    title: t("sell_label"),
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
            price_real: 149000,
            price_sale: 119000,
            use_max: t("use_max_thirty")!,
            info: [
                {
                    id: 1,
                    title: t("sell_label"),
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
                        {
                            id: 5,
                            description: t("p_desc5"),
                        },
                    ]
                },
            ]
        },
        {
            id: 3,
            header: t("Enterprise"),
            price_real: 199000,
            price_sale: 159000,
            use_max: t("unlimited")!,
            info: [
                {
                    id: 1,
                    title: t("sell_label"),
                    check: [
                        {
                            id: 1,
                            description: t("e_desc1")
                        },
                        {
                            id: 2,
                            description: t("e_desc2")
                        },
                        {
                            id: 3,
                            description: t("e_desc3")
                        },
                        {
                            id: 4,
                            description: t("e_desc4")
                        },
                        {
                            id: 5,
                            description: t("e_desc5")
                        },
                    ],
                },

            ]
        }
    ]
    return <BasePriceListScreen data={data} route="product/telesale" title="Telesale" description={t("desc")} />
}