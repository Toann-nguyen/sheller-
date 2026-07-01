import { useTranslation } from "react-i18next"
import { BasePriceListProduct } from "../../../../base/base-temp/base-price-list-prod"
import { PriceListProdModel } from "../../../home/components/model/price-list-model"
// import { dataPriceListProdCenter } from "./data-product-center"

export const PriceListProductCenter = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "price_list" })
    const dataPriceListProdCenter: PriceListProdModel[] = [
        {
            id: 1,
            header: t("Standard"),
            price_real: 149000,
            price_sale: 119000,
            use_max: t("use_max_five")!,
            info: [
                {
                    id: 1,
                    title: t("s_label1"),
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
                {
                    id: 2,
                    title: t("s_label2"),
                    check: [
                        {
                            id: 1,
                            description: t("full_feature")
                        }
                    ]
                }
            ]
        },
        {
            id: 2,
            header: t("Profesional"),
            price_real: 249000,
            price_sale: 199000,
            use_max: t("use_max_thirty")!,
            info: [
                {
                    id: 1,
                    title: t("s_label1"),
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
                {
                    id: 2,
                    title: t("p_label2"),
                    check: [
                        {
                            id: 1,
                            description: t("p_desc1_1"),
                        },
                        {
                            id: 2,
                            description: t("p_desc1_2"),
                        },
                        {
                            id: 3,
                            description: t("p_desc1_3"),
                        },
                    ]
                }
            ]
        },
        {
            id: 3,
            header: t("Enterprise"),
            price_real: 299000,
            price_sale: 239000,
            use_max: t("unlimited")!,
            info: [
                {
                    id: 1,
                    title: t("sell"),
                    check: [
                        {
                            id: 1,
                            description: t("sell_desc1")
                        },
                        {
                            id: 2,
                            description: t("sell_desc2")
                        },
                        {
                            id: 3,
                            description: t("sell_desc3")
                        },
                        {
                            id: 4,
                            description: t("sell_desc4")
                        },
                        {
                            id: 5,
                            description: t("sell_desc5")
                        },
                    ],
                },
                {
                    id: 2,
                    title: t("p_label2"),
                    check: [
                        {
                            id: 1,
                            description: t("wh_desc1"),
                        },
                        {
                            id: 2,
                            description: t("wh_desc2"),
                        },
                    ]
                }

            ]
        }
    ]
    return <BasePriceListProduct data={dataPriceListProdCenter} header={t("header")!} />
}