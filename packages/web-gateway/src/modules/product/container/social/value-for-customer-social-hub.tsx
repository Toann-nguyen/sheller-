import { useTranslation } from "react-i18next"
import { BaseContents } from "../../../../base/base-temp/base-contents"
import { ContentModel } from "../../../home/components/model/value-content-model"

export const ValueForCustomersSocialHub = () => {
    const { t, } = useTranslation("tab-product-social-hub", { keyPrefix: "contents" })

    const dataContents: ContentModel[] = [
        {
            id: 1,
            image: "/images/image35.png",
            label: t("content1"),
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    desc: t("desc1_1")!,
                    icon: "website-outline",

                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "sms-outline",
                },
                {
                    id: 3,
                    label: t("label1_3"),
                    desc: t("desc1_3")!,
                    icon: "notification-outline",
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
                    icon: "website-outline",
                },
                {
                    id: 2,
                    label: t("label2_2"),
                    desc: t("desc2_2")!,
                    icon: "pricing-outline",
                },
                {
                    id: 3,
                    label: t("label2_3"),
                    desc: t("desc2_3")!,
                    icon: "bill-outline",
                },
            ],

        },
        {
            id: 3,
            image: "/images/image38.png",
            label: t("content3"),
            description: [
                {
                    id: 1,
                    label: t("label3_1"),
                    desc: t("desc3_2")!,
                    icon: "delivery-outline",
                },
                {
                    id: 2,
                    label: t("label3_2"),
                    desc: t("desc3_2")!,
                    icon: "product-outline",
                },
            ],
        }
    ]

    return <BaseContents data={dataContents} />
}