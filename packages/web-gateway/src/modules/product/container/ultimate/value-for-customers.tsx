import { useTranslation } from "react-i18next";
import { BaseContents } from "../../../../base/base-temp/base-contents";
import { ContentModel } from "../../../home/components/model/value-content-model";

export const ValueForCustomers = () => {
    const { t, } = useTranslation("tabs-products", { keyPrefix: "contents" });
    const dataContents: ContentModel[] = [
        {
            id: 1,
            image: "/images/image35.png",
            label: t("content1"),
            description: [
                {
                    id: 1,
                    label: t("label1_1"),
                    icon: "call-outline",
                    desc: t("desc1_1")!,
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    icon: "facebook-outline",
                    desc: t("desc1_1")!,
                },
                {
                    id: 3,
                    label: t("label1_3"),
                    icon: "zalo-outline",
                    desc: t("desc1_1")!,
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
                    icon: "infor-outline",
                },
                {
                    id: 3,
                    label: t("label2_3"),
                    desc: t("desc2_3")!,
                    icon: "reload1-outline",
                },
            ],


        },
        {
            id: 3,
            image: "/images/image37.png",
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
            image: "/images/image38.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "cloudcomputing-outline",
                },

            ],

        },
        {
            id: 5,
            image: "/images/image39.png",
            label: t("content5"),
            description: [
                {
                    id: 1,
                    label: t("label5_1"),
                    desc: t("desc5_1")!,
                    icon: "cloudcomputing-outline",
                },
            ],

        },
        {
            id: 6,
            image: "/images/image40.png",
            label: t("content6"),
            description: [
                {
                    id: 1,
                    label: t("label6_1"),
                    desc: t("desc6_1")!,
                    icon: "saler-outline",
                },
            ],
        },
        {
            id: 7,
            image: "/images/image41.png",
            label: t("content7"),
            description: [
                {
                    id: 1,
                    label: t("label7_1"),
                    desc: t("desc7_1")!,
                    icon: "storehouse-outline",
                },
                {
                    id: 2,
                    label: t("label7_2"),
                    desc: t("desc7_2")!,
                    icon: "report-outline",
                },
                {
                    id: 3,
                    label: t("label7_3"),
                    desc: t("desc7_3")!,
                    icon: "clock-outline",
                },
            ],

        },
    ]
    return <BaseContents data={dataContents} />
}