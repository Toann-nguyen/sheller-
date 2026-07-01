import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabSolutionEduOveview = () => {
    const [t,] = useTranslation("tab-solution-edu-view", { keyPrefix: "features" })
    const dataFeature: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("admissions_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("admissions_desc1"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    desc: t("admissions_desc2"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("admissions_desc3"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 4,
                    desc: t("admissions_desc4"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 5,
                    desc: t("admissions_desc5"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 6,
                    desc: t("admissions_desc6"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 7,
                    desc: t("admissions_desc7"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 8,
                    desc: t("admissions_desc8"),
                    icon: "bill-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 9,
                    desc: t("admissions_desc9"),
                    icon: "history-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 10,
                    desc: t("admissions_desc10"),
                    icon: "bill-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 11,
                    desc: t("admissions_desc11"),
                    icon: "history-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 12,
                    desc: t("admissions_desc12"),
                    icon: "sendemail-outline",
                    color: Colors.green[400]
                },
                {
                    id: 13,
                    desc: t("admissions_desc13"),
                    icon: "sms-outline",
                    color: Colors.green[400]
                },
                {
                    id: 14,
                    desc: t("admissions_desc14"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
            ]
        },
        {
            id: 2,
            title: t("prod_label"),
            color_hover: "purple",
            info: [
                {
                    id: 1,
                    desc: t("prod_desc1"),
                    icon: "storehouse-outline",
                    color: Colors.green[400]
                },
                {
                    id: 2,
                    desc: t("prod_desc3"),
                    icon: "import-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("prod_desc3"),
                    icon: "contract-outline",
                    color: Colors.orange[400]
                },

            ]
        },
        {
            id: 3,
            title: t("wh_label"),
            color_hover: "blue",
            info: [
                {
                    id: 1,
                    desc: t("wh_desc1"),
                    icon: "storehouse-outline",
                    color: Colors.green[400]
                },
                {
                    id: 2,
                    desc: t("wh_desc2"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("wh_desc3"),
                    icon: "category-outline",
                    color: Colors.green[400]
                },
                {
                    id: 4,
                    desc: t("wh_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    desc: t("wh_desc5"),
                    icon: "product-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 6,
                    desc: t("wh_desc6"),
                    icon: "role-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 7,
                    desc: t("wh_desc7"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 8,
                    desc: t("wh_desc8"),
                    icon: "storehouse-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 9,
                    desc: t("wh_desc9"),
                    icon: "role-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 10,
                    desc: t("wh_desc10"),
                    icon: "role-outline",
                    color: Colors.green[400]
                },

            ]
        },
        {
            id: 4,
            title: t("acc_label"),
            color_hover: "orange",
            info: [
                {
                    id: 1,
                    desc: t("acc_desc1"),
                    icon: "product-outline",
                    color: Colors.green[400]
                },
                {
                    id: 2,
                    desc: t("acc_desc2"),
                    icon: "delivery-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("acc_desc3"),
                    icon: "bill-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 4,
                    desc: t("acc_desc4"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 5,
                    desc: t("acc_desc5"),
                    icon: "contract-outline",
                    color: Colors.purple[400]
                },
            ]
        },
    ]

    return <FeatureTabProduct data={dataFeature} header={t("header")!} />
}