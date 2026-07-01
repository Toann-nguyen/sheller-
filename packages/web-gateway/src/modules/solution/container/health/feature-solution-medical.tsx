import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabSolutionMedical = () => {
    const { t, } = useTranslation("tab-solution-health-facilities", { keyPrefix: "features" })
    const dataFeatureProdCenter: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("medical_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("medical_desc1"),
                    icon: "storehouse-outline",
                    color: Colors.orange[400],
                },
                {
                    id: 2,
                    desc: t("medical_desc2"),
                    icon: "import-outline",
                    color: Colors.blue[400],
                },
                {
                    id: 3,
                    desc: t("medical_desc3"),
                    icon: "printer-outline",
                    color: Colors.blue[400],
                },
                {
                    id: 4,
                    desc: t("medical_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400],
                },
                {
                    id: 5,
                    desc: t("medical_desc5"),
                    icon: "product-outline",
                    color: Colors.purple[400],
                },
                {
                    id: 6,
                    desc: t("medical_desc6"),
                    icon: "call-outline",
                    color: Colors.orange[400],
                },
                {
                    id: 7,
                    desc: t("medical_desc7"),
                    icon: "vat-outline",
                    color: Colors.green[400],
                },
                {
                    id: 8,
                    desc: t("medical_desc8"),
                    icon: "barcodescanner-outline",
                    color: Colors.purple[400],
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
                    icon: "product-outline",
                    color: Colors.green[400],
                },
                {
                    id: 2,
                    desc: t("prod_desc2"),
                    icon: "import-outline",
                    color: Colors.blue[400],
                },
                {
                    id: 3,
                    desc: t("prod_desc3"),
                    icon: "contract-outline",
                    color: Colors.orange[400],
                },
                {
                    id: 4,
                    desc: t("prod_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400],
                },
                {
                    id: 5,
                    desc: t("prod_desc5"),
                    icon: "product-outline",
                    color: Colors.purple[400],
                },
                {
                    id: 6,
                    desc: t("prod_desc6"),
                    icon: "order-outline",
                    color: Colors.green[400],
                },
                {
                    id: 7,
                    desc: t("prod_desc7"),
                    icon: "vat-outline",
                    color: Colors.orange[400],
                },
            ]
        },
        {
            id: 3,
            title: t("acc_label"),
            color_hover: "blue",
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
                    icon: "clock-outline",
                    color: Colors.green[400]
                },
                {
                    id: 4,
                    desc: t("acc_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    desc: t("acc_desc5"),
                    icon: "bill-outline",
                    color: Colors.purple[400]
                },
            ]
        },
        {
            id: 4,
            title: t("care_label"),
            color_hover: "orange",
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
                    icon: "call-outline",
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
                    icon: "save-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 10,
                    desc: t("care_desc10"),
                    icon: "notification-outline",
                    color: Colors.yellow[400]
                },
            ]
        },

    ]

    return <FeatureTabProduct data={dataFeatureProdCenter} header={t("header")!} />
}