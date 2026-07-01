import { useTranslation } from "react-i18next"
import { BaseContents } from "src/base/base-temp/base-contents"
import { ContentModel } from "src/modules/home/components/model/value-content-model"

export const ValueForCustomersPOS = () => {
    const { t, } = useTranslation("tab-product-pos", { keyPrefix: "contents" })

    const dataContents: ContentModel[] = [
        {
            id: 1,
            image: "/images/image42.png",
            label: t("content1"),
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    icon: "bill-outline",
                    desc: t("desc1_1")!,
                },

            ],

        },
        {
            id: 2,
            image: "/images/image43.png",
            label: t("content2"),
            description: [
                {
                    id: 1,
                    label: t("label2_1"),
                    icon: "card-outline",
                    desc: t("desc2_1")!,
                },

            ],

        },
        {
            id: 3,
            image: "/images/image44.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    icon: "pricing-outline",
                    desc: t("desc3_1")!,
                },

            ],

        },
        {
            id: 4,
            image: "/images/image45.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    icon: "storehouse-outline",
                    desc: t("desc4_1")!,
                },

            ],

        },
        {
            id: 5,
            image: "/images/image46.png",
            label: t("content5"),
            description: [
                {
                    id: 1,
                    label: t("label5_1"),
                    icon: "bill-outline",
                    desc: t("desc5_1")!,
                },

            ],

        },
    ]
    return <BaseContents data={dataContents} />
}