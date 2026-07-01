import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const ValueForSolutionBusiness = () => {
    const [t,] = useTranslation("tab-solution-business", { keyPrefix: "contents" })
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
                    icon: "saler-outline",
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "channel-outline",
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
                    icon: "sms-outline",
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
                    icon: "website-outline",
                },
                {
                    id: 2,
                    label: t("label3_2"),
                    desc: t("desc3_2")!,
                    icon: "sms-outline",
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
                    icon: "saler-outline",
                },
            ],
        },
        {
            id: 5,
            image: "/images/image57.png",
            label: t("content5"),
            // content: t("desc_ct5")!,
            description: [
                {
                    id: 1,
                    label: t("label5_1"),
                    desc: t("desc5_1")!,
                    icon: "saler-outline",
                },

            ],
        },
        {
            id: 6,
            image: "/images/image44.png",
            label: t("content6"),
            // content: t("desc_ct6")!,
            description: [
                {
                    id: 1,
                    label: t("label6_1"),
                    desc: t("desc6_1")!,
                    icon: "bill-outline",
                },
            ],

        },
    ]

    return <BaseContents data={dataContents} header={t("header")!} />
}