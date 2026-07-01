import { useTranslation } from "react-i18next";
import { BaseContents } from "../../../../base/base-temp/base-contents";
import { ContentModel } from "../../../home/components/model/value-content-model";

export const ValueForCustomersTelesale = () => {
    const { t, } = useTranslation("tab-product-telesale", { keyPrefix: "contents" });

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
                    icon: "notification-outline"
                },
                {
                    id: 2,
                    label: t("label1_2"),
                    desc: t("desc1_2")!,
                    icon: "infor-outline"
                },
            ],
        },
        {
            id: 2,
            image: "/images/image47.png",
            label: t("content2"),
            description: [
                {
                    id: 1,
                    label: t("label2_1"),
                    desc: t("desc2_1")!,
                    icon: "notification-outline"
                },
                {
                    id: 2,
                    label: t("label2_2"),
                    desc: t("desc2_2")!,
                    icon: "infor-outline"
                },
            ],

        },
        {
            id: 3,
            image: "/images/image48.png",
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
                    icon: "database",
                },
            ],

        },
        {
            id: 4,
            image: "/images/image41.png",
            label: t("content4"),
            description: [
                {
                    id: 1,
                    label: t("label4_1"),
                    desc: t("desc4_1")!,
                    icon: "filter-outline",
                },
                {
                    id: 2,
                    label: t("label4_2"),
                    desc: t("desc4_2")!,
                    icon: "contactstore-outline",
                },
                {
                    id: 3,
                    label: t("label4_3"),
                    desc: t("desc4_3")!,
                    icon: "infor-outline",
                },
            ],

        }
    ]

    return <BaseContents data={dataContents} />
}