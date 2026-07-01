import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabProductPOS = () => {
    const { t, } = useTranslation("tab-product-pos", { keyPrefix: "features" })
    const dataFeature: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("pos_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("pos_desc1"),
                    icon: "paynote-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 2,
                    desc: t("pos_desc2"),
                    icon: "delivery-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("pos_desc3"),
                    icon: "pricing-outline",
                    color: Colors.green[400]
                },
                {
                    id: 4,
                    desc: t("pos_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    desc: t("pos_desc5"),
                    icon: "website-outline",
                    color: Colors.orange[400]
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
                    color: Colors.purple[400]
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
                    color: Colors.green[400]
                },
                {
                    id: 10,
                    desc: t("wh_desc10"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
            ]
        },
        {
            id: 3,
            title: t("ftpos_label"),
            color_hover: "blue",
            info: [
                {
                    id: 1,
                    desc: t("ftpos_desc1"),
                    icon: "product-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    desc: t("ftpos_desc2"),
                    icon: "product-outline",
                    color: Colors.green[400]
                },
                {
                    id: 3,
                    desc: t("ftpos_desc3"),
                    icon: "clock-outline",
                    color: Colors.green[400]
                },
                {
                    id: 4,
                    desc: t("ftpos_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    desc: t("ftpos_desc5"),
                    icon: "barcodescanner-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 6,
                    desc: t("ftpos_desc4"),
                    icon: "clock-outline",
                    color: Colors.green[400]
                },
                {
                    id: 7,
                    desc: t("ftpos_desc5"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
            ]
        },
    ]
    return <FeatureTabProduct data={dataFeature} header={t("header")!} />
}