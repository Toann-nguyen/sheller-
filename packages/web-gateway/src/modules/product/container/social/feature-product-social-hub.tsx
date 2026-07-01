import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { FeatureTabProduct } from "../../../../base/base-temp/feature-product"
import { ItemFeatureModel } from "../../../home/components/model/item-feature-model"

export const FeatureTabProductSocialHub = () => {
    const { t, } = useTranslation("tab-product-social-hub", { keyPrefix: "features" })
    const dataFeatureProdSocialHub: ItemFeatureModel[] = [
        {
            id: 1,
            title: t("s_label"),
            color_hover: "green",
            info: [
                {
                    id: 1,
                    desc: t("s_desc1"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    desc: t("s_desc2"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    desc: t("s_desc3"),
                    icon: "facebook-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 4,
                    desc: t("s_desc4"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 5,
                    desc: t("s_desc5"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 6,
                    desc: t("s_desc6"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 7,
                    desc: t("s_desc7"),
                    icon: "call-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 8,
                    desc: t("s_desc8"),
                    icon: "role-outline",
                    color: Colors.green[400]
                },
                {
                    id: 9,
                    desc: t("s_desc9"),
                    icon: "history-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 10,
                    desc: t("s_desc10"),
                    icon: "bill-outline",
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
            title: t("shipping_label"),
            color_hover: "blue",
            info: [
                {
                    id: 1,
                    desc: t("shipping_desc1"),
                    icon: "profile-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 2,
                    desc: t("shipping_desc2"),
                    icon: "delivery-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 3,
                    desc: t("shipping_desc3"),
                    icon: "clock-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 4,
                    desc: t("shipping_desc4"),
                    icon: "delivery-outline",
                    color: Colors.green[400]
                },
                {
                    id: 5,
                    desc: t("shipping_desc5"),
                    icon: "bill-outline",
                    color: Colors.purple[400]
                },
            ]
        },
    ]
    return <FeatureTabProduct data={dataFeatureProdSocialHub} header={t("header")!} />
}