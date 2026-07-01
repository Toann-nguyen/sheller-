import { Dropdown, Modal, Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { IOrder, ORDER_PAYMENT_STATUS_GROUPS, SALE_APPROVAL_STATE, SHIPPING_TYPE, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
const { confirm } = Modal;

interface IProps {
    item: IOrder
}

export const ItemPackage = observer(({ item }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "item_order" });
    let { users } = cacheService
    const renderOrderStatus = (state: number) => {
        switch (state) {
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
                return { label: t("new"), color: "text-blue-600" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
                return { label: t("waiting_response_status"), color: "text-gray-900" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
                return { label: t("accept_status"), color: "text-green-500" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
                return { label: t("rejected"), color: "text-purple-300" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
                return { label: t("rollbacked"), color: "text-orange-400" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
                return { label: t("cancel"), color: "text-red-300" }
            default:
                return { label: t("new"), color: "text-blue-600" }
        }
    }

    const renderUserCreated = () => {
        return <div className="flex flex-col min-w-[200px] min-h-[140px] bg-white shadow-md gap-3 items-center p-3 border">
            <button
                className="w-[80px] h-[80px] flex-none text-center rounded-full bg-blue-600 text-white font-medium text-[36px] leading-[44px]">
                {item.created_by_name?.slice(0, 1).toLocaleUpperCase()}
            </button>
            <div className="flex flex-col gap-1 w-full">
                <span className="text-lmd pt-2 font-medium">{item.created_by_name}</span>
                <div className="flex flex-row items-center gap-1 text-gray-700">
                    <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                    <span className="text-lxs"> {users?.find(el => el.id == item.created_by_id)?.email}</span>
                </div>
            </div>
            <div className="w-full">
                <ButtonBase
                    type="button"
                    size="small"
                    template="ActionBlue"
                    iconLeft="send"
                    label={t("send_message") || ""}
                    className="w-full flex items-center justify-center"
                />
            </div>
        </div>
    }
    // render thông tin người mua
    const renderBuyer = () => {
        if (item?.type?.includes(ORDER_TYPE.TYPE_COD)) {
            return (
                <div
                    className="flex items-center gap-1 text-lmd text-gray-900"
                    onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}
                >
                    <span className="font-medium">#{item?.code}</span>
                    <span className="font-medium">-</span>
                    <span className="font-medium">{item?.buyer_info?.name}</span>
                    <span className="font-medium">-</span>
                    <span>{item?.buyer_info?.phone_number}</span>
                    <span className={`${renderOrderStatus(item.state!)?.color} font-medium mx-1`}>({renderOrderStatus(item.state!)?.label})</span>
                </div>
            )
        }
        if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
            return (
                <div
                    className="flex items-center gap-1 text-lmd text-gray-900"
                    onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}
                >
                    <span className="font-medium">#{item?.code}</span>
                    <span className="font-medium">-</span>
                    <span className="font-medium">{item?.buyer_name}</span>
                    <span className="font-medium">-</span>
                    <span>{item?.buyer_phone_number ? item?.buyer_phone_number : ''}</span>
                    <span className={`${renderOrderStatus(item.state!)?.color} font-medium mx-1`}>({renderOrderStatus(item.state!)?.label})</span>
                </div>
            )
        }
        if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
            return (
                <div
                    className="flex items-center gap-1 text-lmd text-gray-900"
                    onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}
                >
                    <span className="font-medium">#{item?.code}</span>
                    <span className="font-medium">-</span>
                    <span className="font-medium">{item?.buyer_info?.name}</span>
                    <span className="font-medium">-</span>
                    <span>{item?.buyer_info?.phone_number}</span>
                    <span className={`${renderOrderStatus(item.state!)?.color} font-medium mx-1`}>({renderOrderStatus(item.state!)?.label})</span>
                </div>
            )
        }
        return <></>
    }
    return <button className={"mx-4 mt-3 px-3 py-2 flex flex-row items-start space-x-2 bg-blue-50"} >
        <div className="flex flex-row w-full gap-5">
            <div className="flex flex-col w-full items-start flex-[2]">
                {renderBuyer()}
                <div className="flex flex-row gap-2">
                    <div className="flex flex-row">
                        <div className=" flex flex-col items-start w-full text-gray-700">
                            <div className="flex flex-row items-center text-gray-700 space-x-1">
                                <IconBase icon="clock-outline" size={14} color={"currentColor"} />
                                <span className="">{moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                            </div>

                            {item?.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE && item.receive_at_warehouse_info &&
                                <div className="text-start flex flex-col">
                                    <Tooltip title={t("buyer_name")}>
                                        <span className="text-lxs">
                                            <IconBase icon="profile-outline" size={14} color={"currentColor"} />
                                            <span className="ml-1 font-medium">{item.buyer_name}</span> - {item.buyer_phone_number}
                                        </span>
                                    </Tooltip>
                                    <Tooltip title={t("receiver_address")}>
                                        <span className="line-clamp-1 min-h-[12px]">
                                            <IconBase icon="building-outline" size={14} color={"currentColor"} />
                                            <span className="ml-1 text-lxs">{item.receive_at_warehouse_info?.address}</span>
                                        </span>
                                        <span className="text-lxs">{t('ward')}:{item.receive_at_warehouse_info?.ward?.name}, {t('district')}: {item.receive_at_warehouse_info?.district?.name}, {t('province')}: {item.receive_at_warehouse_info?.province?.name}</span>
                                    </Tooltip>
                                </div>
                            }

                            {/* Chưa sửa */}
                            {item.shipping_type == SHIPPING_TYPE.BY_VENDOR &&
                                <div className="text-start flex flex-col">
                                    <Tooltip title={t("buyer_name")}>
                                        <div className="flex flex-row items-center text-gray-700 space-x-1">
                                            <IconBase icon="profile-outline" size={12} color={"currentColor"} />
                                            <span> <span className="font-medium">{item.shipping_address?.name} </span> - {item.shipping_address?.phone_number}</span>
                                        </div>
                                    </Tooltip>
                                    <Tooltip title={t("receiver_address")}>
                                        <div className="flex flex-row items-center text-gray-700  space-x-1">
                                            <IconBase icon="building-outline" size={12} color={"currentColor"} />
                                            <span>{item.shipping_address?.address}, {item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province} </span>
                                        </div>
                                    </Tooltip>
                                </div>
                            }

                            {/* Chưa sửa */}
                            {item.shipping_type == SHIPPING_TYPE.AT_STORE && item.receive_at_pos_info &&
                                <div className="text-start flex flex-col">
                                    <Tooltip title={t("buyer_name")}>
                                        <span className="">  <IconBase icon="profile-outline" size={12} color={"currentColor"} /> {item.buyer_name} - {item.buyer_phone_number}</span>
                                    </Tooltip>
                                    <Tooltip title={t("receiver_address")}>
                                        <span><IconBase icon="building-outline" size={12} color={"currentColor"} /> {item.receive_at_pos_info?.address},{item.receive_at_pos_info?.ward} {item.receive_at_pos_info?.district}, {item.receive_at_pos_info?.province}</span>
                                    </Tooltip>
                                </div>}
                            <Dropdown
                                trigger={["hover"]}
                                placement='bottomLeft'
                                dropdownRender={()=>renderUserCreated()}

                            >
                                {item.created_by_name &&
                                    <div className="pt-2 flex flex-row items-center text-gray-700 space-x-1">
                                        <button
                                            className="w-[24px] h-[24px] flex-none flex items-center justify-center rounded-full bg-blue-600 text-white">{item.created_by_name?.slice(0, 1).toLocaleUpperCase()}
                                        </button>
                                        <span> {moment(item.created_at).format('DD/MM/YYYY')}</span>
                                    </div>
                                }
                            </Dropdown>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col items-start">
                        <span className="font-medium">{item.warehouse_info?.name}</span>
                        <span className="text-left">{item.warehouse_info?.address}</span>
                        <span className="text-left">{item.warehouse_info?.ward?.name} {item.warehouse_info?.district?.name} {item.warehouse_info?.province?.name}</span>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-col items-end justify-between">
                <div className="flex flex-row space-x-2">
                    {Boolean(item.approval_configs?.order_need_approval) && <div className=" font-medium">
                        {item.sale_approval_state === SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_NEW && <span>{t("not_approve")}</span>}
                        {item.sale_approval_state === SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_WAIT_APPROVAL && <span >{t("wait_approve")}</span>}
                        {item.sale_approval_state === SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED && <span > {t("approve")}</span>}
                        {item.sale_approval_state === SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_CANCELED && <span > {t("cancel_approve")}</span>}
                        {item.sale_approval_state === SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_REJECTED && <span > {t("reject")}</span>}
                    </div>}
                    {item.type?.find(x => x === ORDER_TYPE.TYPE_COD) &&

                        <span className="text-lmd font-medium text-blue-400">COD</span>
                    }
                    {item.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                        <span className="text-lmd font-medium text-blue-400">POS</span>
                    }

                    {item.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
                        <span className="text-lmd font-medium text-blue-400">Telesale</span>
                    }
                </div>

                <div className="flex flex-col text-gray-900">
                    <span className="text-llg font-medium">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
                    {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE &&
                        <span className="text-lxs text-gray-700 text-end">{t("no_pay")}</span>
                    }
                    {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.DONE &&
                        <span className="text-lxs text-gray-700 text-end">{t("pay_done")}</span>
                    }
                </div>
                <div className=" flex flex-row text-gray-500 space-x-3 items-start">
                    {item.receive_at_pos_info &&
                        <Tooltip title={t("pos")}>
                            <div className="flex flex-row space-x-1 items-start">
                                <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                                <span className="text-left"> {item.receive_at_pos_info?.address} {item.receive_at_pos_info.ward} {item.receive_at_pos_info.district} {item.receive_at_pos_info.province} </span>
                            </div>
                        </Tooltip>
                    }
                    <button className="flex flex-row space-x-1 items-center">
                        <span> {item.sales_order_items!.length!} </span>
                        <IconBase icon="product-outline" size={16} color={"currentColor"} />
                    </button>
                </div>
            </div>
        </div>
    </button>

})