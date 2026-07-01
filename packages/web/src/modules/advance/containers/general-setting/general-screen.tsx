import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const GeneralSettingScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting');
    const { pathname } = useLocation()
    const navigate = useNavigate()

    const dataConfigStore = [
        {
            group_name: t("config_pos_and_firm"),
            cards: [
                {
                    key: "legal_representative",
                    icon: "infor-outline",
                    data: {
                        label: t("legal_representative"),
                        description: t("desc_pos_and_firm")
                    }
                },
                {
                    key: "pos",
                    icon: "location-outline",
                    data: {
                        label: t("pos"),
                        description: t("desc_pos")
                    }
                },
                {
                    key: "waehouse",
                    icon: "storehouse-outline",
                    data: {
                        label: t("waehouse"),
                        description: t("desc_waehouse")
                    }
                },
                {
                    key: "staff",
                    icon: "saler-outline",
                    data: {
                        label: t("staff"),
                        description: t("desc_staff")
                    }
                },
            ]
        },
        {
            group_name: t("salling"),
            cards: [
                {
                    key: "sale_tracing",
                    icon: "infor-outline",
                    data: {
                        label: t("sale_tracing"),
                        description: t("desc_sale_tracing")
                    }
                },
                {
                    key: "tracking_criterial_set_config",
                    icon: "automation-outline",
                    data: {
                        label: t("tracking_criterial_set_config"),
                        description: t("desc_tracking_criterial_set_config")
                    }
                },
                {
                    key: "default_sale_tracking",
                    icon: "location-outline",
                    data: {
                        label: t("default_sale_tracking"),
                        description: t("desc_default_sale_tracking")
                    }
                },
                {
                    key: "order_approve",
                    icon: "bill-outline",
                    data: {
                        label: t("order_approve"),
                        description: t("desc_order")
                    }
                },
                {
                    key: "tax",
                    icon: "vat-outline",
                    data: {
                        label: t("tax"),
                        description: t("desc_tax")
                    }
                },
                {
                    key: "service_package",
                    icon: "infor-outline",
                    data: {
                        label: t("service_package"),
                        description: t("desc_service_package")
                    }
                },
                {
                    key: "product",
                    icon: "product-outline",
                    data: {
                        label: t("product"),
                        description: t("desc_product")
                    }
                },
            ]
        }

    ]


    const onClickSettingStore = (key) => {
        switch (key) {
            case "legal_representative":
                navigate('/advance/general_setting/legal_representative')
                break;
            case "tax":
                navigate('/advance/general_setting/manage_tax')
                break;
            case "pos":
                navigate('/advance/general_setting/address_pos')
                break;
            case "waehouse":
                navigate('/advance/general_setting/warehouses_location')
                break;
            case "product":
                navigate('/product/product_list')
                break;
            case "staff":
                navigate('/advance/general_setting/staffs')
                break;
            case "service_package":
                break;
            case "order_approve":
                navigate('/advance/general_setting/orders')
                break;
            case "sale_tracing":

                break;
            case "tracking_criterial_set_config":

                break;
            case "default_sale_tracking":
                navigate('/advance/general_setting/setting_default_tracking')
                break;
            default:
                break;
        }
    }

    return (
        <div className="flex flex-col w-full">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("general_setting")}</span>
            </div>
            {dataConfigStore.map((item, index) => (
                <div key={index} className="flex flex-col p-3 space-y-3 w-full">
                    <span className="text-llg font-medium">{item.group_name}</span>
                    <div className="grid grid-cols-4 w-full gap-3">
                        {item.cards.map((card, index) => (
                            <div key={index}
                                onClick={() => onClickSettingStore(card.key)}
                                className="h-[100px] flex flex-row space-x-2 bg-blue-50 p-3 hover:bg-blue-100 hover:shadow-md cursor-pointer">
                                <IconBase
                                    icon={card.icon}
                                    size={24}
                                    color={Colors.blue[600]}
                                />
                                <div className="flex flex-col space-y-2">
                                    <span className="text-md font-medium line-clamp-1">{card.data.label}</span>
                                    <span className="text-md text-gray-500 line-clamp-2">{card.data.description}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

        </div>
    )
})