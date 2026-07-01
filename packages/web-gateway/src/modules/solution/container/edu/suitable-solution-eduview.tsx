import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const SuitableSolutionEduOveview = () => {
    const { t, } = useTranslation("tab-solution-edu-view", { keyPrefix: "contents" })
    const data: ContentModel[] = [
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
                    icon: "channel-outline",
                },
                {
                    id: 3,
                    label: t("label1_3"),
                    desc: t("desc1_3")!,
                    icon: "pricing-outline",
                },
            ],
        },
        {
            id: 2,
            image: "/images/image47.png",
            label: t("content2"),
            content: t("desc_ct2")!,
            description: [
                {
                    id: 1,
                    label: t("label2_1"),
                    desc: t("desc2_1")!,
                    icon: "saler-outline",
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
            image: "/images/image47.png",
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
            image: "/images/image48.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "channel-outline",
                },
                {
                    id: 2,
                    label: t("label4_2"),
                    desc: t("desc4_2")!,
                    icon: "profile-outline",
                },
                {
                    id: 3,
                    label: t("label4_3"),
                    desc: t("desc4_3")!,
                    icon: "channel-outline",
                },
                {
                    id: 4,
                    label: t("label4_4"),
                    desc: t("desc4_4")!,
                    icon: "infor-outline",
                },
            ],

        }
    ]
    return <BaseContents data={data} header={t("header")!} />
}