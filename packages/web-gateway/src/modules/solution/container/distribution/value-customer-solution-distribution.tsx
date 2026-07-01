import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const ValueForCustomersDistribution = () => {
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "contents" })
    const dataContents: ContentModel[] = [
        {
            id: 1,
            image: "/images/image49.png",
            label: t("content1"),
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    desc: t("desc1_1")!,
                    icon: "product-outline",

                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "pricing-outline",
                },
            ],

        },
        {
            id: 2,
            image: "/images/image36.png",
            label: t("content2"),
            description: [
                {
                    id: 1,
                    label: t("label2_1"),
                    desc: t("desc2_1")!,
                    icon: "storehouse-outline",
                },
                {
                    id: 2,
                    label: t("label2_2"),
                    desc: t("desc2_2")!,
                    icon: "product-outline",
                },
            ],

        },
        {
            id: 3,
            image: "/images/image50.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    desc: t("desc3_1")!,
                    icon: "pricing-outline",
                },
            ],

        },
        {
            id: 4,
            image: "/images/image51.png",
            label: t("content4"),
            // content: t("desc_ct4")!,
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "product-outline",
                },
            ]
        },
        {
            id: 5,
            image: "/images/image52.png",
            label: t("content5"),
            description: [
                {
                    id: 1,
                    label: t("label5_1"),
                    desc: t("desc5_1")!,
                    icon: "paynote-outline",
                },
                {
                    id: 2,
                    label: t("label5_2"),
                    desc: t("desc5_2")!,
                    icon: "detail3",
                },
            ],

        },
        {
            id: 6,
            image: "/images/image44.png",
            label: t("content6"),
            description: [
                {
                    id: 1,
                    label: t("label6_1"),
                    desc: t("desc6_1")!,
                    icon: "product-outline",
                }
            ],

        },

    ]
    return <BaseContents data={dataContents} header={t("value_for_customer")!} />
}