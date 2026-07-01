import { useTranslation } from "react-i18next";
import { BasePriceListScreen } from "src/base/base-temp/base-price-list-prod-screen";
import { PriceListProdModel } from "src/modules/home/components/model/price-list-model";

export const PriceListUltimateScreen = () => {
    const [t,] = useTranslation("tabs-products", { keyPrefix: "price_list" });
    const data: PriceListProdModel[] = [
        {
            id: 1,
            header: t("Standard"),
            price_real: 299000,
            price_sale: 229000,
            use_max: t("use_max_five")!,
            info: [
                {
                    id: 1,
                    title: t("s1_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("s1_desc1"),
                        },
                        {
                            id: 2,
                            description: t("s1_desc2"),
                        },
                        {
                            id: 3,
                            description: t("s1_desc3"),
                        },
                        {
                            id: 4,
                            description: t("s1_desc4"),
                        },
                        {
                            id: 5,
                            description: t("s1_desc5"),
                        },
                    ],
                },
                {
                    id: 2,
                    title: t("s2_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("s2_desc1"),
                        },
                        {
                            id: 2,
                            description: t("s2_desc2"),
                        },
                        {
                            id: 3,
                            description: t("s2_desc3"),
                        },

                    ],
                },
                {
                    id: 3,
                    title: t("s3_label3"),
                    check: [
                        {
                            id: 1,
                            description: t("s3_desc1"),
                        },
                    ],
                },
                {
                    id: 4,
                    title: t("s4_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("s4_desc1"),
                        },
                        {
                            id: 2,
                            description: t("s4_desc2"),
                        },
                    ],
                },
            ]
        },
        {
            id: 2,
            header: t("Profesional"),
            price_real: 349000,
            price_sale: 279000,
            use_max: t("use_max_five")!,
            info: [
                {
                    id: 1,
                    title: t("s1_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("p1_desc1"),
                        },
                        {
                            id: 2,
                            description: t("p1_desc2"),
                        },
                        {
                            id: 3,
                            description: t("p1_desc3"),
                        },
                        {
                            id: 4,
                            description: t("p1_desc4"),
                        },

                    ],
                },
                {
                    id: 2,
                    title: t("s2_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("p2_desc1"),
                        },
                        {
                            id: 2,
                            description: t("p2_desc2"),
                        },
                        {
                            id: 3,
                            description: t("p2_desc3"),
                        },
                        {
                            id: 4,
                            description: t("p2_desc4"),
                        },
                        {
                            id: 5,
                            description: t("p2_desc5"),
                        },

                    ],
                },
                {
                    id: 3,
                    title: t("s3_label3"),
                    check: [
                        {
                            id: 1,
                            description: t("p3_desc1"),
                        },

                    ],
                },
            ]
        },
        {
            id: 3,
            header: t("Enterprise"),
            price_real: 399000,
            price_sale: 319000,
            use_max: t("unlimited")!,
            info: [
                {
                    id: 1,
                    title: t("s1_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("e1_desc1"),
                        },
                        {
                            id: 2,
                            description: t("e1_desc2"),
                        },
                        {
                            id: 3,
                            description: t("e1_desc3"),
                        },
                        {
                            id: 4,
                            description: t("e1_desc4"),
                        },
                        {
                            id: 5,
                            description: t("e1_desc5"),
                        },
                    ],
                },
                {
                    id: 2,
                    title: t("s2_label1"),
                    check: [
                        {
                            id: 1,
                            description: t("e2_desc1"),
                        },
                        {
                            id: 2,
                            description: t("e2_desc2"),
                        },
                        {
                            id: 3,
                            description: t("e2_desc3"),
                        },
                        {
                            id: 4,
                            description: t("e2_desc4"),
                        },

                    ],
                },
                {
                    id: 3,
                    title: t("s3_label3"),
                    check: [
                        {
                            id: 1,
                            description: t("e3_desc1"),
                        },
                    ],
                },
            ]

        }

    ]
    return <BasePriceListScreen data={data} route="product/ultimate" title="Ultimate" description={t("description")} />
}