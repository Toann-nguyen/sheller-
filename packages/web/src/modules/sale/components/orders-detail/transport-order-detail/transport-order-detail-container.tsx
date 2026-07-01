import classNames from "classnames";
import { REASON_EXPORT_TYPE, RECONCILIATION_STATUS } from "core-model";
import { useSaleOrdersContext } from "core-modules";
import { PaymentTaskAction, ShippingAPI, ShippingTaskAction, WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";
import { EmptyTransportOrderDetail } from "src/modules/sale/components/orders-detail/transport-order-detail/empty-transport-order-detail";
import { ItemShippingQuotes } from "src/modules/sale/components/orders-detail/transport-order-detail/item-shipping-quotes";
import { ItemShippingServices } from "src/modules/sale/components/orders-detail/transport-order-detail/item-shipping-services";
import { CollapseExtend, IconBase, Loading } from "web-components";

export const TransportOrderDetailContainer = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { itemView, isShowContent, handleToggleStateContent } = useSaleOrdersContext()
  const [listShipping, setListShipping] = useState<any>([])
  const [dataCompareShippingCost, setCompareShippingCost] = useState<any>([])
  const [dataHandOverTransport, setHandOverTransport] = useState<any>([])
  const [isFetching, setFetching] = useState({
    listShipping: false,
    unitTransport: false,
    handOverTransport: false,
    compareShippingCost: false,
    unitTransportStatus: false
  })

  const listTransportFeeByOrder = async () => {
    setFetching({ ...isFetching, listShipping: true })
    let res = await ShippingAPI.listTransportFeeByOrder(itemView?.id);
    if (res.Status) {
      setListShipping(res.Data.data);
    }
    setFetching({ ...isFetching, listShipping: false })
  }

  const getCompareShippingCost = async () => {
    setFetching({ ...isFetching, compareShippingCost: true })
    const params = {
      order_id: itemView?.id
    }
    let res = await ShippingAPI.listControlBillById(params)
    if (res.Status) {
      setCompareShippingCost(res.Data.data);
    }
    setFetching({ ...isFetching, compareShippingCost: false })
  }

  const getHandOverTransport = async () => {
    setFetching({ ...isFetching, handOverTransport: true })
    const params = {
      order_id: itemView?.id,
      reason_type: REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR
    }
    const resApi = await WarehouseAPI.getInventoryExportLists(params)
    if (resApi.Status) {
      setHandOverTransport(resApi.Data.data)
    }
    setFetching({ ...isFetching, handOverTransport: false })
  }

  useMemo(async () => {
    if (itemView?.id) {
      await listTransportFeeByOrder()
    }
  }, [itemView?.id])

  useMemo(async () => {
    if (itemView?.id) {
      await getCompareShippingCost()
    }
  }, [itemView?.id])

  useMemo(async () => {
    if (itemView?.id) {
      await getHandOverTransport()
    }
  }, [itemView?.id])

  const dataShippingCheckbox = [
    { id: ShippingTaskAction.HAND_OVER, },
    { id: ShippingTaskAction.CHECK_SHIPPING, },
    { id: ShippingTaskAction.CHECK_RETURN,  },
    { id: PaymentTaskAction.CHECK_COD_WITH_DVVC  }
  ]

  const isCheckHasAction = (actionList: any[]) => {
    return dataShippingCheckbox.some(x => actionList.includes(x.id))
  }

  const renderStatusShippingCost = (status) => {
    if (status === RECONCILIATION_STATUS.STATUS_NEW) {
      return t('new_reconciliation_slip')
    }
    if (status === RECONCILIATION_STATUS.STATUS_IN_PROGRESS) {
      return t('reconciliation')
    }
    if (status === RECONCILIATION_STATUS.STATUS_COMPLETED) {
      return t('complete_reconciliation')
    }
    if (status === RECONCILIATION_STATUS.STATUS_CANCELED) {
      return t('reconciliation_cancelled')
    }
    if (status === RECONCILIATION_STATUS.STATUS_DRAFT) {
      return t('draft_reconciliation_form')
    }
    return t('no_information')
  }

  console.log(itemView?.shipping_action,"shipping_action")

  return (
    <div className="text-lmd text-gray-700">
      <LabelOrderDetail icon="delivery-outline" label="transport" />
      {/* Không render ra gì với đơn POS */}
      {itemView?.type?.includes(1) && <>
        <div className="h-[68px] flex items-center justify-center text-lmd text-gray-500">
          {t('pos_orders')}
        </div>
      </>}
      {/* Render với đơn Telesales */}
      {itemView?.type?.includes(2) && <>
        <div className="flex flex-col gap-2 px-3 py-2.5 text-gray-900 text-lmd">
          <div className="flex items-center gap-1 text-gray-700">
            <span>{t('reception_day')}:</span>
            <span>{t('no_information')}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-700">
            <span className="text-gray-700">{t('current_transport_status')}:</span>
            <span className="font-medium">{t('no_information')}</span>
          </div>
        </div >
        <div className="flex flex-col">
          <div className={classNames("px-3 py-1 w-full flex justify-between items-center", {
            "border-b border-gray-100": isShowContent('call_for_shipping_quote'),
            "border-t border-gray-100": !isShowContent('call_for_shipping_quote')
          })}>
            <div className="flex items-center gap-2">
              <IconBase icon={`${ itemView?.shipping_action?.includes(ShippingTaskAction.CHECK_SHIPPING)? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
              <span className="text-md">{t('call_for_shipping_quote')}</span>
            </div>
            <button
              onClick={() => handleToggleStateContent('call_for_shipping_quote')}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
              {isShowContent('call_for_shipping_quote') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
              {!isShowContent('call_for_shipping_quote') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
            </button>
          </div>
          <CollapseExtend isOpen={(isShowContent('call_for_shipping_quote'))}>
            {
              isFetching.listShipping && <div className="h-[90px] w-full flex items-center justify-center">
                <Loading />
              </div>
            }
            <div className="p-3 flex items-center gap-3 flex-wrap">
              {(!isFetching.listShipping && listShipping?.length) > 0 &&
                listShipping?.map(item => (<ItemShippingQuotes price={item?.total_fee} image_ids={item?.ship_vendor_id} />))
              }
            </div>
            {(!isFetching.listShipping && listShipping?.length === 0) && <EmptyTransportOrderDetail label={t('no_shipping_quote_yet')} heightContent={90} />}
          </CollapseExtend>
        </div>
        <div className="flex flex-col">
          <div className={classNames("px-3 py-1 w-full flex justify-between items-center",
            { " border-y border-gray-100": isShowContent('select_shipping_unit') },
            { " border-t border-gray-100": !isShowContent('select_shipping_unit') },
          )}>
            <div className="flex items-center gap-2">
              <IconBase icon={`${ itemView?.shipping_action?.includes(ShippingTaskAction.SHIPPING_SELLECT)? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
              <span className="text-md">{t('select_shipping_unit')}</span>
            </div>
            <button
              onClick={() => handleToggleStateContent('select_shipping_unit')}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
              {isShowContent('select_shipping_unit') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
              {!isShowContent('select_shipping_unit') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
            </button>
          </div>
          <CollapseExtend isOpen={(isShowContent('select_shipping_unit'))}>
            {itemView?.shipping_vendor && <div className="p-3 flex items-center gap-3">
              {<ItemShippingServices label={itemView?.shipping_vendor?.name} price={itemView?.shipping_fee?.total_fee} image_id={itemView?.shipping_fee?.ship_vendor_image_id} />}
            </div>}
            {!itemView?.shipping_vendor && <EmptyTransportOrderDetail label={t('no_shipping_unit_selected')} heightContent={60} />}
          </CollapseExtend>
        </div>
        <div className="flex flex-col">
          <div className={classNames("px-3 py-1 w-full flex justify-between items-center",
            { " border-y border-gray-100": isShowContent('hand_over_transportation') },
            { " border-t border-gray-100": !isShowContent('hand_over_transportation') },
          )}>
            <div className="flex items-center gap-2">
              <IconBase icon={`${ itemView?.shipping_action?.includes(ShippingTaskAction.HAND_OVER)? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
              <span className="text-md">{t('hand_over_transportation')}</span>
            </div>
            <button
              onClick={() => handleToggleStateContent('hand_over_transportation')}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
              {isShowContent('hand_over_transportation') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
              {!isShowContent('hand_over_transportation') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
            </button>
          </div>
          <CollapseExtend isOpen={(isShowContent('hand_over_transportation'))}>
            <div className="flex flex-col gap-2 p-3">
              {isFetching.handOverTransport && <div className="h-[45px] w-full flex items-center justify-center">
                <Loading />
              </div>}
              {(!isFetching.handOverTransport && dataHandOverTransport?.length > 0) && dataHandOverTransport?.map((it, index) => {
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="w-[45%] flex-none">{it?.code}</div>
                    <div className="w-[25%] flex-none">{t('date_create')}: {moment(it?.created_at).format("DD/MM/YYYY")}</div>
                    <div className="w-[30%] flex-none text-end">{it?.status_title}</div>
                  </div>
                )
              })}
              {!isFetching.handOverTransport && dataHandOverTransport?.length === 0 &&
                <EmptyTransportOrderDetail label={t('goods_not_yet_delivered_to_the_carrier')} heightContent={48} />
              }
            </div>
          </CollapseExtend>
        </div>
        <div className="flex flex-col">
          <div className={classNames("px-3 py-1 w-full flex justify-between items-center",
            { " border-y border-gray-100": isShowContent('compare_shipping_costs_and_cod_orders') },
            { " border-t border-gray-100": !isShowContent('compare_shipping_costs_and_cod_orders') },
          )}>
            <div className="flex items-center gap-2">
              <IconBase icon={`${ itemView?.shipping_action?.includes(PaymentTaskAction.CHECK_COD_WITH_DVVC)? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
              <span className="text-md">{t('compare_shipping_costs_and_cod_orders')}</span>
            </div>
            <button
              onClick={() => handleToggleStateContent('compare_shipping_costs')}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
              {isShowContent('compare_shipping_costs') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
              {!isShowContent('compare_shipping_costs') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
            </button>
          </div>
          <CollapseExtend isOpen={(isShowContent('compare_shipping_costs'))}>
            {isFetching.compareShippingCost && <div className="h-[48px] w-full flex items-center justify-center">
              <Loading />
            </div>}
            <div className="flex flex-col gap-2 p-3">
              {(!isFetching.compareShippingCost && dataCompareShippingCost?.length > 0) && dataCompareShippingCost?.map((it, index) => {
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="w-[45%] flex-none">{it?.code}</div>
                    <div className="w-[25%] flex-none">{t('date_create')}: {moment(it?.created_at).format("DD/MM/YYYY")}</div>
                    <div className="w-[30%] flex-none text-end">{renderStatusShippingCost(it?.status)}</div>
                  </div>
                )
              })}
              {!isFetching.compareShippingCost && dataCompareShippingCost?.length === 0 &&
                <EmptyTransportOrderDetail label={t('shipping_fee_&_COD_order_not_checked')} heightContent={48} />
              }
            </div>
          </CollapseExtend>
        </div>
        <div className="flex flex-col">
          <div className="px-3 py-1 w-full flex justify-between items-center border-y border-gray-100">
            <div className="flex items-center gap-2">
              <IconBase icon={`${ itemView?.shipping_action?.includes(ShippingTaskAction.SHIPPING_STATUS)? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
              <span className="text-md">{t('shipping_unit_status')}</span>
            </div>
            <button
              onClick={() => handleToggleStateContent('shipping_unit_status')}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
              {isShowContent('shipping_unit_status') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
              {!isShowContent('shipping_unit_status') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
            </button>
          </div>
          <CollapseExtend isOpen={(isShowContent('shipping_unit_status'))}>
            {/* <ListShippingServiceStatus /> */}
            <EmptyTransportOrderDetail label={t('goods_not_yet_delivered_to_the_carrier')} heightContent={168} />
          </CollapseExtend>
        </div>
      </>}
    </div>
  )
})
