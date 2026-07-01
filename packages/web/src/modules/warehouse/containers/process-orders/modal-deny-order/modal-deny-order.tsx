import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { ListWareHousesModalContext } from "core-modules";
import { IOrderReject, IOrderV3, REJECT_REASON_TYPE, WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { DropdownUserCreated } from "src/modules/sale/components/orders/shared-order-component/dropdown-user-created";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup } from "web-components";

interface IProps {
  orderItem: IOrderV3;
  onCloseModal: (value: boolean) => void;
  onRefresh?: () => void;
}

export const ModalDenyOrder = observer(({ orderItem, onCloseModal, onRefresh }: IProps) => {
  const [t] = useTranslation("warehouse-process-order", { keyPrefix: "modal_deny_order" });
  const context = useContext(ListWareHousesModalContext);
  const [reason, setReason] = useState<string>();
  const [reasonType, setReasonType] = useState<REJECT_REASON_TYPE>();
  const [reasonTypeError, setReasonTypeError] = useState<string>()


  const denyPurpose = [
    { value: 1, label: t("good_run_out") },
    { value: 2, label: t("no_longer_business") },
    { value: 3, label: t("higher_shipping_fee") },
    { value: 4, label: t("other") },
  ]

  const handleEvictionOrder = async () => {
    if (!reasonType) {
      setReasonTypeError(t('reason_type_error')!)
      return
    }
    let params: IOrderReject = {
      order_id: orderItem?.id!,
      reason: reason,
      reason_type: reasonType
    }
    let res: any = await context?.onDenyOrder(params);
    if (res.status) {
      onCloseModal(false);
      clearState();
      onRefresh && onRefresh()!;
    }
  }

  const handleCloseModal = () => {
    onCloseModal(false);
    clearState();
  }

  const clearState = () => {
    setReason(undefined);
    setReasonType(undefined);
    setReasonTypeError(undefined);
  }

  const renderOrderWarehouseProcessingState = () => {
    switch (orderItem?.warehouse_processing_state) {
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
    if (orderItem?.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{orderItem?.buyer_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{orderItem?.buyer_info?.phone_number ? orderItem?.buyer_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    if (orderItem?.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={Colors.gray[700]} />
          <span className="font-medium text-left">{orderItem?.buyer_for_info?.name}</span>
          <div className="flex-none w-[1px] h-4 bg-gray-200 mx-1">{""}</div>
          <span className="flex-none">{orderItem?.buyer_for_info ? orderItem?.buyer_for_info?.phone_number : t('no_information')}</span>
        </div>
      )
    }
    return <></>
  }

  const renderAddress = () => {
    if (orderItem.type?.includes(ORDER_TYPE.TYPE_POS)) {
      return (
        <>
          <div className="flex gap-1">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="font-medium text-left">{orderItem.pos_info?.name}</span>
          </div>
          {orderItem.pos_info?.id &&
            <>
              <div className="flex justify-start gap-1">
                <div className="w-4 flex-none"></div>
                <span className="text-gray-500 text-start">{orderItem.pos_info?.name} - {orderItem.pos_info?.phone_number}</span>
              </div>
              <div className="flex justify-start text-start text-gray-500 gap-1">
                <div className="w-4 flex-none"></div>
                <span>{`${orderItem.pos_info?.address} ${orderItem.pos_info?.ward} ${orderItem.pos_info?.district} ${orderItem.pos_info?.province}`}</span>
              </div>
            </>
          }
        </>
      )
    }
    if (orderItem.type?.includes(ORDER_TYPE.TYPE_TELESALES)) {
      return (
        <div className="text-lmd text-gray-500">
          <div className="flex gap-1 items-center">
            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
            <span className="text-left">{orderItem.shipping_address?.address_infor?.address}</span>
          </div>
          <div className="flex justify-start text-start text-gray-500 gap-1">
            <div className="w-4 flex-none"></div>
            <span className="line-clamp-1">{`${orderItem.shipping_address?.address_infor?.ward} ${orderItem.shipping_address?.address_infor?.district} ${orderItem.shipping_address?.address_infor?.province}`}</span>
          </div>
        </div>
      )
    }
    return <></>
  }

  return (
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('refuse_to_accept_orders')}</span>
          <button onClick={handleCloseModal}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-[496px] flex flex-col px-4 pt-[10px] gap-4">
        <div className="h-[140px] w-full flex flex-col px-3 py-[10px] border border-gray-100 rounded-[4px] gap-1.5 text-lmd text-gray-700">
          <div className="flex items-center justify-between text-llg text-gray-900 gap-1">
            <div className="flex items-center gap-1">
              <span className="text-llg font-medium">#{orderItem.code}</span>
              <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span>
            </div>
            <div className="flex items-center">
              <div className="w-0 h-0 border-t-[20px] border-t-transparent  border-r-[6px] border-r-blue-50"></div>
              {orderItem?.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                <div className="flex items-center gap-1 bg-blue-50  px-2 py-0.5 text-blue-300 flex-none">
                  <span className="text-lmd">POS</span>
                </div>
              }
              {orderItem?.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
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
              <span className="text-[18px] leading-[24px] font-medium text-gray-900">{currencyFormat(orderItem?.value_total)} {CURRENCY_MONEY.VND}</span>
            </div>
          </div>
          <div className="flex flex-row justify-between w-full">
            <div className="flex w-1/2 items-center gap-6 py-1.5">

              {orderItem?.created_by_name &&
                <DropdownUserCreated item={orderItem} />
              }
              <div className=" flex flex-row text-gray-700 space-x-3 items-center">
                {orderItem?.is_pos_order ?
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left"> {orderItem?.pos_info?.name}</span>
                  </div>
                  :
                  <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon="pos-outline" size={16} color={"currentColor"} />
                    <span className="text-left">Telesales/ Chat</span>
                  </div>
                }
                <button className="flex flex-row space-x-1 items-center">
                  <span> {orderItem?.sale_order_item_total} </span>
                  <IconBase icon="product-outline" size={16} color={"currentColor"} />
                </button>
              </div>
            </div>
            <div className="flex gap-2 items-center justify-between">
              {<ListActionProcessingOrder taskInfo={orderItem?.task_info} isWarehouse={true} />}
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col space-y-2">
          <span className="font-medium text-lmd">{t("reasion_refuse")}</span>
          {reasonTypeError && <span className="text-red-400 text-xs">{reasonTypeError}</span>}
          <RadioGroup
           primary vertical
           data={denyPurpose}
           value={reasonType}
            onChange={(value) => setReasonType(value)}
            />
        </div>
        <div className="w-full flex flex-col space-y-2.5">
          <span className="font-medium text-lmd">{t("refuse_description")}</span>
          <textarea
            className='border border-gray-200 w-full h-[120px] px-3 py-2.5 outline-none  resize-none rounded-sm'
            placeholder={t("enter_description") || ""}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('close') || ''} size='xs'
          onClick={handleCloseModal}
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('deny') || ''}
          iconLeft="close-outline"
          onClick={handleEvictionOrder}
        />
      </div>
    </div>
  )
})
