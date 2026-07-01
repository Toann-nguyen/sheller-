import { Dropdown, Modal, Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { IOrderV3, ORDER_PAYMENT_STATUS_GROUPS, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { Colors } from "web-assets";
import { isObject } from "web-common";
import { ButtonBase, IconBase } from "web-components";
const { confirm } = Modal;

interface IProps {
  item: IOrderV3
}

export const ItemPackageProcessingOrder = observer(({ item }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "item_order" });
  let { users } = cacheService

  const listOrderProcessingIcons = [
    {
      key: "deposit-outline",
      textColor: "text-green-500",
      bgColor: "bg-green-50",
      label: t("deposit2-outline"),
      isChecked: false
    },
    {
      key: "vat",
      textColor: "text-green-500",
      bgColor: "bg-green-50",
      label: t("vat"),
      isChecked: true
    },
    {
      key: "packing-outline",
      textColor: "text-green-500",
      bgColor: "bg-green-50",
      label: t("packing-outline"),
      isChecked: true
    },
    {
      key: "sorting-outline",
      textColor: "text-green-500",
      bgColor: "bg-green-50",
      label: t("check_goods"),
      isChecked: true
    },
    {
      key: "packing-outline",
      textColor: "text-orange-300",
      bgColor: "bg-orange-50",
      label: t("packing"),
      isChecked: true
    },
    {
      key: "export-outline",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      label: t("export_warehouse"),
      isChecked: true
    },
    {
      key: "note-outline",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      label: t("attach_notes_to_the_package"),
      isChecked: true
    },
    {
      key: "delivery-outline",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      label: t("hand_over_to_the_transport_unit"),
      isChecked: true
    },
    {
      key: "lastupdate-outline",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      label: t("shipping_control"),
      isChecked: false
    },
    {
      key: "returnproduct-outline",
      textColor: "text-green-500",
      bgColor: "bg-green-50",
      label: t("check_returned_goods"),
      isChecked: false
    }
  ]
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


  const renderOrderState = () => {
    switch (item?.state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
        return { label: t("cancel_status"), color: "text-gray-500" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      default:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
    }
  }

  const renderBuyerInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div
          className="flex items-center text-llg text-gray-900"
        >
          <span className="font-medium">#{item?.code}</span>
          <span className="font-medium px-1">-</span>
          <span className="font-medium line-clamp-1 cursor-pointer"
            onClick={() => window.open("/order/order_processing/" + item.id, '_blank')}
          >{item?.buyer_for_info?.name}</span>
          <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
          <span className="line-clamp-1">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          <span className={`${renderOrderState()?.color} font-medium mx-3`}>({renderOrderState()?.label})</span>
        </div>
      )
    }
    return (
      <div className="flex items-center text-llg text-gray-900">
        <span className="font-medium">#{item?.code}</span>
        <span className="font-medium px-1">-</span>
        <span className="font-medium line-clamp-1 cursor-pointer"
          onClick={() => window.open("/order/order_processing/" + item?.id, '_blank')}
        >{item?.buyer_info?.name}</span>
        <span className="inline-block w-[1px] h-5 bg-gray-200 mx-2">{""}</span>
        <span className="line-clamp-1">{item?.buyer_info?.phone_number}</span>
        <span className={`${renderOrderState()?.color} font-medium mx-3`}>({renderOrderState()?.label})</span>
      </div>
    )
  }

  const renderBuyerGiveInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{item?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{item?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_for_info ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    return <></>
  }

  const renderReceiverInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{item?.buyer_for_info?.name}</span>
            <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
            <span className="flex-none">{item?.buyer_for_info?.phone_number ? item?.buyer_for_info?.phone_number : t('no_information')}</span>
          </div>
          {item?.pos_info?.id &&
            <>
              <div className="flex justify-start gap-1">
                <div className="w-4 flex-none"></div>
                <span className="text-gray-500 text-start">{item?.pos_info?.name} - {item?.pos_info?.phone_number}</span>
              </div>
              <div className="flex justify-start text-start text-gray-500 gap-1">
                <div className="w-4 flex-none"></div>
                <span>{`${item?.pos_info?.address} ${item?.pos_info?.ward} ${item?.pos_info?.district} ${item?.pos_info?.province}`}</span>
              </div>
            </>
          }
        </>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{item?.shipping_address?.address_infor?.name}</span>
            <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
            <span className="flex-none">{isObject(item?.shipping_address?.address_infor) ? item?.shipping_address?.address_infor?.phone_number : t('no_information')}</span>
          </div>
          <div className="flex justify-start gap-1">
            <div className="w-4 flex-none"></div>
            <span className="text-gray-500 text-start">{item?.shipping_address?.address_infor?.address}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span>{`${item?.shipping_address?.address_infor?.ward} ${item?.shipping_address?.address_infor?.district} ${item?.shipping_address?.address_infor?.province}`}</span>
          </div>
        </>
      )
    }
    return <></>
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
  return <button className={"mx-4 mt-3 px-3 py-2 flex flex-row items-start space-x-2 border border-gray-100 rounded-[4px]"} >
    <div className="flex flex-row w-full gap-5">
      <div className="flex flex-col w-full items-start flex-[2]">
        <div className="w-full flex justify-between gap-1.5 text-gray-700 text-lmd">
          {renderBuyerInfo()}
          <div className="flex flex-row items-center space-x-2">
            <div className="flex items-center">
              <div className="w-0 h-0 border-t-[20px] border-t-transparent  border-r-[6px] border-r-blue-50"></div>
              {item?.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                <div className="flex items-center gap-1 bg-blue-50  px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd font-medium">POS</span>
                </div>
              }
              {item?.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
                <div className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd font-medium">Telesale</span>
                </div>
              }
              <div className="w-0 h-0 border-b-[20px] border-b-transparent  border-l-[6px] border-l-blue-50"></div>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-row justify-between">
          <div className="flex flex-col">
            {renderBuyerGiveInfo()}
            {renderReceiverInfo()}
          </div>
          <div className="flex flex-col w-2/5 text-end mt-[22px]">
            <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
            {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE &&
              <span className="text-lmd text-gray-700">{t("no_pay")}</span>
            }
            {item.is_payment_done == ORDER_PAYMENT_STATUS_GROUPS.DONE &&
              <span className="text-lmd text-gray-700">{t("pay_done")}</span>
            }
          </div>
        </div>
        <div className="w-full flex flex-row justify-between">
          <div className="flex-none flex ">
            <Dropdown
              trigger={["hover"]}
              placement='bottomLeft'
              dropdownRender={()=>renderUserCreated()}

            >
              {item.created_by_name &&
                <div className="flex flex-row items-center text-gray-700 space-x-1">
                  <button
                    className="w-6 h-6 flex-none rounded-full bg-blue-600 text-white">{item.created_by_name?.slice(0, 1).toLocaleUpperCase()}
                  </button>
                  <span> {moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
              }
            </Dropdown>
            <div className="ml-3 flex flex-row text-gray-700 space-x-3 items-center">
              {item.is_pos_order ?
                <Tooltip title={t("pos")}>
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left"> {item.pos_info?.name}</span>
                  </div>
                </Tooltip> : <Tooltip title={t("Telesales")}>
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left">Telesales/ Chat</span>
                  </div>
                </Tooltip>

              }
              <button className="flex flex-row space-x-1 items-center">
                <span> {item?.sale_order_item_total} </span>
                <IconBase icon="product-outline" size={16} color={"currentColor"} />
              </button>
            </div>
          </div>
          <div className="flex gap-2 items-center justify-between">
            {<ListActionProcessingOrder taskInfo={item?.task_info} />}
          </div>
        </div>


      </div>
    </div>
  </button>

})
