import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const ValueForSolutionHealthFac = () => {
    const { t, } = useTranslation("tab-solution-health-facilities", { keyPrefix: "contents" })
    const dataContents: ContentModel[] = [
        {
            id: 1,
            image: "/images/image53.png",
            label: t("content1"),
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    desc: t("desc1_1")!,
                    icon: "barcode",
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "product-outline",
                },
            ],

        },
        {
            id: 2,
            image: "/images/image50.png",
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
            image: "/images/image51.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    desc: t("desc3_1")!,
                    icon: "takecare-outline",
                },
                {
                    id: 2,
                    label: t("label3_2"),
                    desc: t("desc3_2")!,
                    icon: "channel-outline",
                },
            ],

        },
    ]
    return <BaseContents data={dataContents} header={t("header")!} />
}