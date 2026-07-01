import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ACTION_RECONCILIATION_TYPE, SHIPPING_PROCESSING_TYPE } from "core-model";
import { useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { MenuInfo } from "rc-menu/lib/interface";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { dataProductCharacteristic } from "web-common";
import { CheckMark, IconBase } from "web-components";

interface Iprops {
    item: BillOfLadingForControlModel
}

export const ItemBillOfladingInforStep2 = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()
    const handleClick = (value: MenuInfo) => {
        if (value.key == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_JOINT) {
            item.controlling_results_status = value.key
        }
        if (value.key == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE) {
            item.controlling_results_status = value.key
        }
    }
    const changeTextType = (status) => {
        if (status == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_JOINT) {
            return t("fit")
        }
        if (status == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE) {
            return t("need_discuss")
        }
        return t("confirm")
    }

    return (
        <div className="w-full flex flex-row border-b">
            <div className="flex flex-col space-y-1 flex-[1.5] border-r border-gray-100 px-3 py-2 relative">
                <span className="text-lxs text-gray-500">{t("bill_of_lading")}</span>
                <span className="text-lmd text-gray-900">{item.transport_code}</span>
                <span className="text-lxs text-blue-400">{item.package_code}</span>
                <span className="text-lxs text-gray-500">{t("shipping")}: {item.shipping_address_from}</span>
                <span className="text-lxs text-gray-500">{t("receive")}: {item.shipping_address_to}</span>
                <span className="text-lxs text-gray-500">{t("hand_over")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                <button className="absolute right-2 top-0">
                    <CheckMark primary checked={item.isCheck} onChange={() => item.isCheck = !item.isCheck} />
                </button>

            </div>
            <div className="flex flex-col flex-[2] border-r border-gray-100">
                <div className="flex flex-row">
                    <div className="border-b border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className="text-lmd font-medium">{t("exported_good_infor")}</span>
                    </div>
                    <div className="border-b border-l border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className="text-lmd font-medium">{t("shipping_party")}</span>
                    </div>
                </div>

                <div className="flex flex-row">
                    <div className="border-b border-gray-100 flex w-full justify-center min-h-[33px] items-center px-2 py-1">
                        <span className="text-lxs text-gray-700">{item.specification_name} {Number(item.long)}x{Number(item.width)}x{(Number(item.height))}</span>
                    </div>
                    <div className="border-b border-l border-gray-100 flex w-full justify-center min-h-[33px] items-center px-2 py-1">
                        <span className="text-lxs text-gray-700">{item.ship_vendor_specification_name}</span>
                    </div>
                </div>

                <div className="flex flex-row">
                    <div className="border-b border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className={classNames(
                            "text-lxs ",
                            { "text-gray-700": Number(item.weight) == Number(item.ship_vendor_weight) },
                            { "text-red-300": Number(item.weight) != Number(item.ship_vendor_weight) }
                        )}>
                            {Number(item.weight)} (gram)
                        </span>
                    </div>
                    <div className="border-b border-l border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className={classNames(
                            "text-lxs ",
                            { "text-gray-700": Number(item.weight) == Number(item.ship_vendor_weight) },
                            { "text-red-300": Number(item.weight) != Number(item.ship_vendor_weight) }
                        )}>
                            {Number(item.ship_vendor_weight)} (gram)
                        </span>
                    </div>
                </div>

                <div className="flex flex-row">
                    <div className="border-b border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className={classNames(
                            "text-lxs ",
                            { "text-gray-700": Number(item.fee) == Number(item.ship_vendor_fee) },
                            { "text-red-300": Number(item.fee) != Number(item.ship_vendor_fee) }
                        )}>
                            {t("report_quote")} {currencyFormat(Math.round(Number(item.ship_vendor_fee)))}
                        </span>
                    </div>
                    <div className="border-b border-l border-gray-100 flex w-full justify-center h-[33px] items-center">
                        <span className={classNames(
                            "text-lxs ",
                            { "text-gray-700": Number(item.fee) == Number(item.ship_vendor_fee) },
                            { "text-red-300": Number(item.fee) != Number(item.ship_vendor_fee) }
                        )}>
                            {t("shipping_price")} {currencyFormat(Math.round(Number(item.ship_vendor_fee)))}
                        </span>
                        <span className="text-lxs text-gray-700"></span>
                    </div>
                </div>

                <div className="flex flex-row">
                    <div className=" flex w-full flex-row space-x-2 justify-center h-[33px] items-center">
                        <IconBase size={12} icon="brokeglass-outline" color={Colors.gray[700]} />
                        <IconBase size={12} icon="keepdry-outline" color={Colors.gray[700]} />
                        <IconBase size={12} icon="thermometer-outline" color={Colors.gray[700]} />
                        <IconBase size={12} icon="handlewithcare-outline" color={Colors.gray[700]} />
                        <IconBase size={12} icon="nosun-outline" color={Colors.gray[700]} />
                        <IconBase size={12} icon="upsign-outline" color={Colors.gray[700]} />
                    </div>
                    <div className=" flex w-full border-l border-gray-100 flex-row space-x-2 justify-center h-[33px] items-center">
                        {dataProductCharacteristic.filter(el => item.ship_vendor_pack_characteristic?.includes(el.id)).map((el, index) => (
                            <IconBase key={index} size={12} icon={el.icon} color={Colors.gray[700]} />
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex-[0.8] items-center justify-center px-3 flex border-r border-gray-100">
                <span className="text-lmd text-gray-900">{item.delivery_status == (SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED).toString() ? t("shipped") : ""}</span>
            </div>
            <div className="flex-[0.8] flex-col items-center flex justify-center">
                <Dropdown
                    menu={{
                        items: [
                            {
                                key: ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_JOINT,
                                label: t("fit"),
                            },
                            {
                                key: ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE,
                                label: t("need_discuss"),
                            },
                        ],
                        defaultSelectedKeys: item.controlling_results_status && [item.controlling_results_status as string],
                        onClick: (value) => handleClick(value),
                    }}
                >
                    <button className="flex flex-row space-x-1 items-center">
                        <span className="text-lmd font-medium">{changeTextType(item.controlling_results_status)}</span>
                        <IconBase icon="arrowdown" size={16} />
                    </button>
                </Dropdown>
                {item.errorContrllingAction && data.isCheckValidate && <span className="text-lsm text-red-300">{t(item.errorContrllingAction)}</span>}
            </div>
        </div>
    )
})