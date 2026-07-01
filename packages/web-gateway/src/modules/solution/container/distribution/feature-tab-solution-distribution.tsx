import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabSolutionDistribution = () => {
    const { t, } = useTranslation("tab-solution-distribution", { keyPrefix: "features" })
    const dataFeatureProdCenter: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("prod_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("prod_desc1"),
                    icon: "product-outlinee",
                    color: Colors.orange[400],
                },
                {
                    id: 2,
                    desc: t("prod_desc2"),
                    icon: "facebook-outline",
                    color: Colors.blue[400],
                },
                {
                    id: 3,
                    desc: t("prod_desc3"),
                    icon: "categories-outline",
                    color: Colors.blue[400],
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
                    icon: "barcodescanner-outline",
                    color: Colors.purple[400],
                },
                {
                    id: 6,
                    desc: t("prod_desc6"),
                    icon: "call-outline",
                    color: Colors.orange[400],
                },
                {
                    id: 7,
                    desc: t("prod_desc7"),
                    icon: "vat-outline",
                    color: Colors.green[400],
                },
            ]
        },
        {
            id: 2,
            title: t("wh_label"),
            color_hover: "purple",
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
                    icon: "import-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("wh_desc3"),
                    icon: "contract-outline",
                    color: Colors.orange[400]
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
                    icon: "order-outline",
                    color: Colors.green[400]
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
                    icon: "product-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 9,
                    desc: t("wh_desc9"),
                    icon: "order-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 10,
                    desc: t("wh_desc10"),
                    icon: "call-outline",
                    color: Colors.green[400]
                },
                {
                    id: 11,
                    desc: t("wh_desc11"),
                    icon: "product-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 12,
                    desc: t("wh_desc12"),
                    icon: "market-outline",
                    color: Colors.green[400]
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
                {
                    id: 6,
                    desc: t("acc_desc6"),
                    icon: "clock-outline",
                    color: Colors.green[400]
                },
                {
                    id: 7,
                    desc: t("acc_desc7"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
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
                    icon: "call-outline",
                    color: Colors.orange[400]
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
                    icon: "clock-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 10,
                    desc: t("care_desc10"),
                    icon: "role-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 11,
                    desc: t("care_desc11"),
                    icon: "clock-outline",
                    color: Colors.purple[400]
                },
            ]
        },
        {
            id: 5,
            title: t("shipping_label"),
            color_hover: "purple",
            info: [
                {
                    id: 1,
                    desc: t("shipping_desc1"),
                    icon: "product-outline",
                    color: Colors.green[400]
                },
                {
                    id: 2,
                    desc: t("shipping_desc2"),
                    icon: "delivery-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("shipping_desc3"),
                    icon: "clock-outline",
                    color: Colors.green[400]
                },
                {
                    id: 4,
                    desc: t("shipping_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    desc: t("shipping_desc5"),
                    icon: "bill-outline",
                    color: Colors.purple[400]
                },
            ]
        },
        {
            id: 6,
            title: t("train_label"),
            color_hover: "blue",
            info: [
                {
                    id: 1,
                    desc: t("train_desc1"),
                    icon: "profile-outline",
                    color: Colors.blue[400]
                },
            ]
        },
    ]

    return <FeatureTabProduct data={dataFeatureProdCenter} header={t("header")!} />
}