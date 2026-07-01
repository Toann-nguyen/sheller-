import { useTranslation } from "react-i18next"
import { BasePriceListProduct } from "../../../../base/base-temp/base-price-list-prod"
import { PriceListProdModel } from "../../../home/components/model/price-list-model"

export const PriceListPOSContainer = () => {
    const [t,] = useTranslation("tab-product-pos", { keyPrefix: "price_list" })
    const data: PriceListProdModel[] = [
        {
            id: 1,
            header: t("Standard"),
            price_real: 299000,
            price_sale: 149000,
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
            price_real: 299000,
            price_sale: 199000,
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
            price_real: 299000,
            price_sale: 239000,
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
    return <BasePriceListProduct data={data} header={t("header")!} description={t("desc")!} />
}