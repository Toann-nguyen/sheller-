import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabSolutionBusiness = () => {
    const [t,] = useTranslation("tab-solution-business", { keyPrefix: "features" })
    const dataFeature: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("care_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("care_desc1"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    desc: t("care_desc2"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("care_desc3"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 4,
                    desc: t("care_desc4"),
                    icon: "zalo-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 5,
                    desc: t("care_desc5"),
                    icon: "zalo-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 6,
                    desc: t("care_desc6"),
                    icon: "mail-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 7,
                    desc: t("care_desc7"),
                    icon: "sms-outline",
                    color: Colors.green[400]
                },
                {
                    id: 8,
                    desc: t("care_desc8"),
                    icon: "role-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 9,
                    desc: t("care_desc9"),
                    icon: "notification-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 10,
                    desc: t("care_desc10"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 11,
                    desc: t("care_desc11"),
                    icon: "bill-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 12,
                    desc: t("care_desc12"),
                    icon: "mail-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 13,
                    desc: t("care_desc13"),
                    icon: "save-outline",
                    color: Colors.purple[400]
                },
            ]
        },
    ]

    return <FeatureTabProduct data={dataFeature} header={t("header")!} />
}