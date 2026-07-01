import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { WarehouseSaleOrdersContextType, useAcceptOrderInWarehouseContext } from "core-modules";
import { IOrderV3, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, Toast } from "web-components";

interface IProps {
  onCloseModal: (value: boolean) => void;
  item: IOrderV3,
  context: any;
}

export const ModalApproveOrder = observer(({ onCloseModal, item, context }: IProps) => {
  const { onRefresh } = useContext(context) as WarehouseSaleOrdersContextType;
  const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
  const { bills, dataOrder, updateActionOrder, clearData, selectWarehouse, selectPayment, selectShipping } = useAcceptOrderInWarehouseContext();
  const dataWarehouseCheckbox = [
    { id: 1, label: t("check") },
    { id: 2, label: t("packing") },
    { id: 3, label: t("export") },
    { id: 4, label: t("notes_packages") },
    { id: 5, label: t("receiver_warehouse") },
  ]
  const dataPaymentCheckbox = [
    { id: 1, label: t("conlect_money_pos") },
    { id: 2, label: t("check_account") },
    { id: 3, label: t("check_COD_with_DVVC") }
  ]
  const dataShippingCheckbox = [
    { id: 1, label: t("hand_over") },
    { id: 2, label: t("check_shipping") },
    { id: 3, label: t("check_return") }
  ]

  const onHandOver = async () => {
    try {
      showLoading()
      let res = await updateActionOrder(item.id!, item.pay_type!)
      hideLoading();
      if (res.status) {
        Toast(res.message, 'success');
        onCloseModal(true);
        onRefresh();
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  const renderOrderWarehouseProcessingState = () => {
    switch (item?.warehouse_processing_state) {
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING:
        return { label: t("waiting_accept_status"), color: "text-orange-400" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REVOKED:
        return { label: t("rollbacked"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_DONE:
        return { label: t("done"), color: "text-green-500" }
      default:
        return { label: t(""), color: "" }
    }
  }

  const renderBuyerInfo = () => {
    if (item?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{item?.buyer_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{item?.buyer_info?.phone_number ? item?.buyer_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    if (item?.type?.includes(ORDER_TYPE.TYPE_POS)) {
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

  const renderAddress = () => {
    if (item.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{item.pos_info?.name}</span>
          </div>
          {item.pos_info?.id &&
            <>
              <div className="flex justify-start text-start text-gray-500 gap-1">
                <div className="w-4 flex-none"></div>
                <span>{`${item.pos_info?.address} ${item.pos_info?.ward} ${item.pos_info?.district} ${item.pos_info?.province}`}</span>
              </div>
            </>
          }
        </>
      )
    }
    if (item.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="text-lmd text-gray-500 flex flex-col gap-0.5">
          <div className="flex gap-1 items-center">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-left">{item.shipping_address?.address_infor?.address}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span className="line-clamp-1">{`${item.shipping_address?.address_infor?.ward} ${item.shipping_address?.address_infor?.district} ${item.shipping_address?.address_infor?.province}`}</span>
          </div>
        </div>
      )
    }
    return <></>
  }

  return <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
    <div className='flex-none h-[52px] w-full'>
      <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
        <span className='text-llg text-black font-medium'>{t('accept_order')}</span>
        <button onClick={() => {
          onCloseModal(false)
        }}
        >
          <IconBase icon='close-outline' size={20} color={Colors.black} />
        </button>
      </div>
    </div>
    <div className="h-[496px] overflow-y-auto">
      <div className="px-4 py-2.5">
        <div className="h-[140px] w-full flex flex-col px-3 py-[10px] border border-gray-100 rounded-[4px] gap-1.5 text-lmd text-gray-700">
          <div className="flex items-center justify-between text-llg text-gray-900 gap-1">
            <div className="flex items-center gap-1">
              <span className="text-llg font-medium">#{item.code}</span>
              <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span>
            </div>
            <div className="flex items-center">
              <div className="w-0 h-0 border-t-[20px] border-t-transparent  border-r-[6px] border-r-blue-50"></div>
              {item?.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                <div className="flex items-center gap-1 bg-blue-50  px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd">POS</span>
                </div>
              }
              {item?.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
                <div className="flex items-center gap-1 bg-blue-50 px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd">Telesale</span>
                </div>
              }
              <div className="w-0 h-0 border-b-[20px] border-b-transparent  border-l-[6px] border-l-blue-50"></div>
            </div>
          </div>
          <div className="flex w-full gap-6 justify-between items-center">
            <div className="flex flex-col gap-1.5">
              {renderBuyerInfo()}
              {renderAddress()}
            </div>

            <div className="flex flex-col text-end ">
              <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(item?.value_total)} {CURRENCY_MONEY.VND}</span>
            </div>
          </div>
          <div className="flex flex-row justify-between w-full">
            <div className="flex w-1/2 items-center gap-6 py-1.5">

              {item?.created_by_name &&
                <DropdownUserCreated item={item} />
              }
              <div className=" flex flex-row text-gray-700 space-x-3 items-center">
                {item?.is_pos_order ?
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left"> {item?.pos_info?.name}</span>
                  </div>
                  :
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left">Telesales/ Chat</span>
                  </div>
                }
                <button className="flex flex-row space-x-1 items-center">
                  <span> {item?.sale_order_item_total} </span>
                  <IconBase icon="product-outline" size={16} color={"currentColor"} />
                </button>
              </div>
            </div>
            <div className="flex gap-2 items-center justify-between">
              {<ListActionProcessingOrder taskInfo={item?.task_info} isWarehouse={true} />}
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 py-2 flex flex-col">
        <span className="font-medium ">{t("thinks_to_do")}</span>
        <span>1.{t("at_warehouse")}:</span>
        <div className="flex flex-row space-x-3">
          {dataWarehouseCheckbox.map(x => (
            <div className="flex flex-row items-center space-x-1" key={x.id}>
              <CheckBox
                primary
                size="xs"
                checked={dataOrder.warehouse_action.includes(x.id) ? true : false}
                onChange={(e) => {
                  selectWarehouse(x.id);
                }}
              />
              <span className="text-md text-gray-900">{x.label}</span>
            </div>
          ))}
        </div>
        {dataOrder.err_warehouse && <span className="text-red-400 text-lsm">  {t(dataOrder.err_warehouse!)}</span>}
        <span>2.{t("pay")}:</span>
        <div className="flex flex-row space-x-3">
          {dataPaymentCheckbox.map(x => (
            <div className="flex flex-row items-center space-x-1" key={x.id}>
              <CheckBox
                primary
                size="xs"
                checked={dataOrder.payment_action.includes(x.id) ? true : false}
                onChange={(e) => {
                  selectPayment(x.id);
                }}
              />
              <span className="text-md text-gray-900">{x.label}</span>
            </div>
          ))}
        </div>
        {dataOrder.err_payment && <span className="text-red-400 text-lsm">  {t(dataOrder.err_payment!)}</span>}
        <span>3.{t("shipping")}:</span>
        <div className="flex flex-row space-x-3">
          {dataShippingCheckbox.map(x => (
            <div className="flex flex-row items-center space-x-1" key={x.id}>
              <CheckBox
                primary
                size="xs"
                checked={dataOrder.shipping_action.includes(x.id) ? true : false}
                onChange={(e) => {
                  selectShipping(x.id);
                }}
              />
              <span className="text-md text-gray-900">{x.label}</span>
            </div>
          ))}

        </div>
        {dataOrder.err_shipping && <span className="text-red-400 text-lsm">  {t(dataOrder.err_shipping!)}</span>}
      </div>
    </div>
    <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
      <ButtonBase
        template='ActionBase'
        size='xs'
        label={t('cancel') || ''}
        onClick={() => {
          clearData()
          onCloseModal(false)
        }}
      />
      <ButtonBase
        template='ActionBlue'
        size='xs'
        label={t('submit') || ''}
        iconLeft="done-outline"
        onClick={() => {
          onHandOver()
        }}
      />
    </div>
  </div>

})
