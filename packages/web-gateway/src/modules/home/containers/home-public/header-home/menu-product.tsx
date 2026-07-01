import { Dropdown } from "antd"
import classNames from "classnames"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router-dom"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemAllContentCard } from "./item-all-content-card"

interface IProps {
    setActiveDropdonw: (v: boolean) => void
    isActiveDropdonw: boolean
}

export const MenuProductsContainer = ({ setActiveDropdonw, isActiveDropdonw }: IProps) => {
    const { t, } = useTranslation("home-public", { keyPrefix: "header" })
    const [selectTabs, setSelectMenuTabs] = useState(0);
    const [hoveredItemId, setHoveredItemId] = useState<number>(0);
    const location = useLocation()

    const dataCard = [
        {
            id: 1,
            title: t("card1"),
            desc: t("desc_card1"),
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
                    label: t("c1_label2"),
                    desc: t("c1_desc2"),
                    icon: "saler-outline",
                    color: Colors.orange[400]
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
                    color: Colors.yellow[400]
                },
                {
                    id: 5,
                    label: t("c1_label5"),
                    desc: t("c1_desc5"),
                    icon: "delivery-outline",
                    color: Colors.blue[400]
                }]
        },
        {
            id: 2,
            title: t("card2"),
            desc: t("desc_card2"),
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
                    icon: "call-outline",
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
                    color: Colors.green[400]
                },
                {
                    id: 5,
                    label: t("c2_label5"),
                    desc: t("c2_desc5"),
                    icon: "saler-outline",
                    color: Colors.blue[400]
                },
                // {
                //     id: 6,
                //     label: t("c2_label6"),
                //     desc: t("c2_desc6"),
                //     icon: "pricing-outline"
                // }
            ]
        },
        {
            id: 3,
            title: t("card3"),
            desc: t("desc_card3"),
            info: [
                {
                    id: 1,
                    label: t("c3_label1"),
                    desc: t("c3_desc1"),
                    icon: "settings-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 2,
                    label: t("c3_label2"),
                    desc: t("c3_desc2"),
                    icon: "saler-outline",
                    color: Colors.orange[400]
                },
                {
                    id: 3,
                    label: t("c3_label3"),
                    desc: t("c3_desc3"),
                    icon: "contract-outline",
                    color: Colors.yellow[400]
                },
                {
                    id: 4,
                    label: t("c3_label4"),
                    desc: t("c2_desc4"),
                    icon: "wifi-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 5,
                    label: t("c3_label5"),
                    desc: t("c3_desc5"),
                    icon: "test-outline",
                    color: Colors.green[400]
                },
                // {
                //     id: 6,
                //     label: t("c3_label6"),
                //     desc: t("c3_desc6"),
                //     icon: "pos-outline"
                // }
            ]
        },
        {
            id: 4,
            title: t("card4"),
            desc: t("desc_card4"),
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
                    icon: "storehouse-outline",
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    label: t("c4_label3"),
                    desc: t("c4_desc3"),
                    icon: "channel-outline",
                    color: Colors.green[400]
                },
            ]
        },
        {
            id: 5,
            title: t("card5"),
            desc: t("desc_card5"),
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
                    color: Colors.blue[400]
                },
                {
                    id: 3,
                    label: t("c5_label3"),
                    desc: t("c5_desc3"),
                    icon: "company-outline",
                    color: Colors.purple[400]
                },
                {
                    id: 4,
                    label: t("c5_label4"),
                    desc: t("c5_desc4"),
                    icon: "channel-outline",
                    color: Colors.green[400]
                },
            ]
        },
    ]
    const dataProduct = [
        {
            id: 1,
            icon: "/images/selling.png",
            title: t("ORES_Ultimate"),
            description: t("ORES_Ultimate_desc"),
            // onclick: () => {
            //     navigate('/products')
            // }
        },
        {
            id: 2,
            icon: "/images/cashier.png",
            title: t("ORES_Pos"),
            description: t("ORES_Pos_desc")
        },
        {
            id: 3,
            icon: "/images/telesales.png",
            title: t("ORES_Telesale"),
            description: t("ORES_Telesale_desc")
        },
        {
            id: 4,
            icon: "/images/classroom.png",
            title: t("ORES_Center"),
            description: t("ORES_Center_desc"),
            onclick: () => {

            }
        },
        {
            id: 5,
            icon: "/images/shopping.png",
            title: t("Social_Hub"),
            description: t("ORES_Social_Hub_desc")
        },
    ]
    const checkSelect = (id) => {
        if (id === 1) {
            setSelectMenuTabs(0)
        } else if (id === 2) {
            setSelectMenuTabs(1)
        } else if (id === 3) {
            setSelectMenuTabs(2)
        } else if (id === 4) {
            setSelectMenuTabs(3)
        } else if (id === 5) {
            setSelectMenuTabs(4)
        }
    }

    const renderDropdownProduct = () => {
        return <button className=" mt-3 w-screen  justify-center rounded-sm z-[96] flex flex-col h-[429px] bg-white  drop-shadow-lg   items-center p-10">
            <div className={classNames(" grid grid-cols-5 gap-x-5",
                { "hidden": selectTabs === 0 || selectTabs === 1 || selectTabs === 2 || selectTabs === 3 || selectTabs === 4 })} >
                {dataProduct.map(item => (
                    <div key={Math.random()}
                        onClick={() => {
                            checkSelect(item.id)

                        }}
                        className=" group2 hover:text-green-400 hover:drop-shadow-xl  w-[224px] h-[308px] bg-[#F2F8F5]  p-[30px] flex flex-col items-center "
                        onMouseEnter={() => setHoveredItemId(item.id)}
                        onMouseLeave={() => setHoveredItemId(0)}
                    >
                        <img src={item.icon}
                            className={classNames("w-[72px] h-[72px] object-contain ", {
                                "  visible ease-out  transition duration-100 transform group2-hover:scale-110": item.id === hoveredItemId,
                            })}

                        />
                        <span className="pt-8 pb-6 font-medium text-xl ">{item.title}</span>
                        <span className="text-gray-500 ">{item.description}</span>
                    </div>
                ))}
            </div>

            <div className={classNames(" flex w-[1200px] border-y border-l border-green-500 h-[372px] bg-green-50",
                { "hidden": selectTabs === 6 })} >
                <ItemAllContentCard setActiveDropdonw={setActiveDropdonw} selectTabs={selectTabs} indexTab={0} dataCard={dataCard[0]} title="Ultimate" route="/product/ultimate" setSelectMenuTabs={setSelectMenuTabs} />
                <ItemAllContentCard setActiveDropdonw={setActiveDropdonw} selectTabs={selectTabs} indexTab={1} dataCard={dataCard[3]} title="POS" route="/product/pos" setSelectMenuTabs={setSelectMenuTabs} />
                <ItemAllContentCard setActiveDropdonw={setActiveDropdonw} selectTabs={selectTabs} indexTab={2} dataCard={dataCard[1]} title="Telesale" route="/product/telesale" setSelectMenuTabs={setSelectMenuTabs} />
                <ItemAllContentCard setActiveDropdonw={setActiveDropdonw} selectTabs={selectTabs} indexTab={3} dataCard={dataCard[2]} title="Center" route="/product/center" setSelectMenuTabs={setSelectMenuTabs} />
                <ItemAllContentCard setActiveDropdonw={setActiveDropdonw} selectTabs={selectTabs} indexTab={4} dataCard={dataCard[4]} title="Social Hub" route="/product/social" setSelectMenuTabs={setSelectMenuTabs} />
            </div>
        </button>
    }

    return <Dropdown
        className="relative"
        overlay={renderDropdownProduct()}
        placement="bottom"
        trigger={["click"]}
        open={isActiveDropdonw}
        onOpenChange={(value) => setActiveDropdonw(value)}

    >
        <div className={classNames("flex justify-center space-x-1 group text-gray-300 hover:text-white",
            { "text-white": isActiveDropdonw },
            { "text-white": location.pathname === '/product/ultimate' || location.pathname === '/product/ultimate/support' || location.pathname === '/product/ultimate/price' },
            { "text-white": location.pathname === '/product/pos' || location.pathname === '/product/pos/support' || location.pathname === '/product/pos/price' },
            { "text-white": location.pathname === '/product/center' || location.pathname === '/product/center/support' || location.pathname === '/product/center/price' },
            { "text-white": location.pathname === '/product/telesale' || location.pathname === '/product/telesale/support' || location.pathname === '/product/telesale/price' },
            { "text-white": location.pathname === '/product/social' || location.pathname === '/product/social/support' || location.pathname === '/product/social/price' },
        )} >
            <button className=" uppercase ">{t("product")}</button>
            <IconBase icon="arrowdown" size={20} color="currentColor" />
        </div>
    </Dropdown>
}