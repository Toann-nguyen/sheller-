import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const ValueForCustomersCenter = () => {
    const { t, } = useTranslation("tab-product-center", { keyPrefix: "contents" })
    const valueCustomerProdCenter: ContentModel[] = [
        {
            id: 1,
            image: "/images/image35.png",
            label: t("content1"),
            content: t("desc_ct1")!,
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    desc: t("desc1_1")!,
                    icon: "saler-outline",
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "facebook-outline",
                },
                {
                    id: 3,
                    label: t("label1_3"),
                    desc: t("desc1_3")!,
                    icon: "saler-outline",
                },
                {
                    id: 4,
                    label: t("label1_4"),
                    desc: t("desc1_4")!,
                    icon: "saler-outline",
                },
                {
                    id: 5,
                    label: t("label1_5"),
                    desc: t("desc1_5")!,
                    icon: "saler-outline",
                },
            ],
        },
        {
            id: 2,
            image: "/images/image47.png",
            label: t("content2"),
            // content: t("desc_ct2")!,
            description: [
                {
                    id: 5,
                    label: t("label2_1"),
                    desc: t("desc2_1")!,
                    icon: "takecare-outline",
                },

            ],

        },
        {
            id: 3,
            image: "/images/image47.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    desc: t("desc3_1")!,
                    icon: "storehouse-outline",
                },
                {
                    id: 2,
                    label: t("label3_2"),
                    desc: t("desc3_2")!,
                    icon: "database",
                },
            ],

        },
        {
            id: 4,
            image: "/images/image48.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "education-outline",
                },
                {
                    id: 2,
                    label: t("label4_2"),
                    desc: t("desc4_2")!,
                    icon: "education-outline",
                },
            ],

        }
    ]
    return <BaseContents data={valueCustomerProdCenter} header={t("value_for_customer")!} />
}