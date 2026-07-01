import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { ItemCardPart3 } from "./item-card-part3"

export const Part3Container = () => {
    const { t, } = useTranslation("home-public", { keyPrefix: "part3" })
    const dataCard = [
        {
            id: 1,
            title: t("card1"),
            desc: t("desc_card1"),
            color: "green",
            info: [
                {
                    id: 1,
                    label: t("c1_label1"),
                    desc: t("c1_desc1"),
                    icon: "settings-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    label: t("c1_label5"),
                    desc: t("c1_desc5"),
                    icon: "delivery-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 3,
                    label: t("c1_label3"),
                    desc: t("c1_desc3"),
                    icon: "storehouse-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 4,
                    label: t("c1_label4"),
                    desc: t("c1_desc4"),
                    icon: "pricing-outline",
                    color: Colors.blue[400]
                },
            ]
        },
        {
            id: 2,
            title: t("card2"),
            desc: t("desc_card2"),
            color: "purple",
            info: [
                {
                    id: 1,
                    label: t("c2_label1"),
                    desc: t("c2_desc1"),
                    icon: "settings-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    label: t("c2_label2"),
                    desc: t("c2_desc2"),
                    icon: "saler-outline",
                    color: Colors.green[400]
                },
                {
                    id: 3,
                    label: t("c2_label3"),
                    desc: t("c2_desc3"),
                    icon: "history-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 4,
                    label: t("c2_label4"),
                    desc: t("c2_desc4"),
                    icon: "takecare-outline",
                    color: Colors.blue[400]
                },
            ]
        },
        {
            id: 3,
            title: t("card3"),
            desc: t("desc_card3"),
            color: "blue",
            info: [
                {
                    id: 1,
                    label: t("c3_label1"),
                    desc: t("c3_desc1"),
                    icon: "channel-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    label: t("c3_label2"),
                    desc: t("c3_desc2"),
                    icon: "takecare-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    label: t("c3_label3"),
                    desc: t("c3_desc3"),
                    icon: "saler-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 4,
                    label: t("c3_label4"),
                    desc: t("c2_desc4"),
                    icon: "bill-outline",
                    color: Colors.green[400]
                },
            ]
        },
        {
            id: 4,
            title: t("card4"),
            desc: t("desc_card4"),
            color: "orange",
            info: [
                {
                    id: 1,
                    label: t("c4_label1"),
                    desc: t("c4_desc1"),
                    icon: "pos-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 2,
                    label: t("c4_label2"),
                    desc: t("c4_desc2"),
                    icon: "cart-outline",
                    color: Colors.green[400]
                },
                {
                    id: 3,
                    label: t("c4_label3"),
                    desc: t("c4_desc3"),
                    icon: "paynote-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 4,
                    label: t("c4_label4"),
                    desc: t("c4_desc4"),
                    icon: "pricing-outline",
                    color: Colors.yellow[400]
                },
            ]
        },
        {
            id: 5,
            title: t("card5"),
            desc: t("desc_card5"),
            color: "purple",
            info: [
                {
                    id: 1,
                    label: t("c5_label1"),
                    desc: t("c5_desc1"),
                    icon: "wechat-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    label: t("c5_label2"),
                    desc: t("c5_desc2"),
                    icon: "sms-outline",
                    color: Colors.green[400]
                },
                {
                    id: 3,
                    label: t("c5_label3"),
                    desc: t("c5_desc3"),
                    icon: "history-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 4,
                    label: t("c5_label4"),
                    desc: t("c5_desc4"),
                    icon: "settings-outline",
                    color: Colors.blue[400]
                },
            ]
        },
    ]


    return <div className="w-full flex flex-col items-center">
        <div className="px-4 py-5 xl:px-0 lg:py-20 w-full max-w-[1200px] flex flex-col justify-center items-center ">
            <span className="max-md:text-xl md:text-3xl font-medium">{t("header")}</span>
            <span className="mt-2 mb-5 lg:mb-[60px] lg:mt-5 text-lmd font-medium lg:text-llg text-center text-gray-500">{t("desc")}</span>
            <div className="w-full flex flex-col gap-y-5">
                {dataCard.map((item, index) => <ItemCardPart3 item={item} key={index} />)}
            </div>
        </div>
    </div>
}