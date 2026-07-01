import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const MeanForSolutionDigital = () => {
    const [t,] = useTranslation("tab-solution-digital-conversition", { keyPrefix: "contents" })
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
                    icon: "database",
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "channel-outline",
                },
                {
                    id: 3,
                    label: t("label1_3"),
                    desc: t("desc1_3")!,
                    icon: "storehouse-outline",
                },
                {
                    id: 4,
                    label: t("label1_4"),
                    desc: t("desc1_4")!,
                    icon: "pos-outline",
                },
                {
                    id: 5,
                    label: t("label1_5"),
                    desc: t("desc1_5")!,
                    icon: "company-outline",
                },
            ],
        },
        {
            id: 2,
            image: "/images/image40.png",
            label: t("content2"),
            description: [
                {
                    id: 1,
                    label: t("label2_1"),
                    desc: t("desc2_1")!,
                    icon: "database",
                },
                {
                    id: 2,
                    label: t("label2_2"),
                    desc: t("desc2_2")!,
                    icon: "channel-outline",
                },
            ],

        },
        {
            id: 3,
            image: "/images/image55.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    desc: t("desc3_1")!,
                    icon: "database",
                },
                {
                    id: 2,
                    label: t("label3_2"),
                    desc: t("desc3_2")!,
                    icon: "channel-outline",
                },
            ],

        },
        {
            id: 4,
            image: "/images/image56.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "database",
                },
                {
                    id: 2,
                    label: t("label4_2"),
                    desc: t("desc4_2")!,
                    icon: "channel-outline",
                },
            ],

        },
        {
            id: 5,
            image: "/images/image54.png",
            label: t("content5"),
            description: [
                {
                    id: 1,
                    label: t("label5_1"),
                    desc: t("desc5_1")!,
                    icon: "padlock-outline",
                },
                {
                    id: 2,
                    label: t("label5_2"),
                    desc: t("desc5_2")!,
                    icon: "service-outline",
                },
            ],

        },

    ]

    return <BaseContents data={dataContents} header={t("header")!} />
}