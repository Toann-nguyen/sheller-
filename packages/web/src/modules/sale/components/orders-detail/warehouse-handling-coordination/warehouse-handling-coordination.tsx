import { ORDER_TYPE } from "core-model";
import { IOrderDetailV3, OrderAPI, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";
import { EmptyWarehouseHandlingCoordination } from "src/modules/sale/components/orders-detail/warehouse-handling-coordination/empty-warehouse-handling-coording";
import { ProcessingCoordinationHistory } from "src/modules/sale/components/orders-detail/warehouse-handling-coordination/processing-coordination-history";
import { Loading } from "web-components";

interface IProps {
  data?: IOrderDetailV3
}
export const WarehouseHandlingCoordination = observer(({ data }: IProps) => {
  const { t } = useTranslation("order", { keyPrefix: "order_detail" })
  const [tProcess] = useTranslation("process_order", { keyPrefix: "item_order" })
  const [dataHistory, setDataHistory] = useState<any>([])
  const [isFetching, setFetching] = useState(false)
  useMemo(async () => {
    if (data?.id) {
      setFetching(true)
      try {
        if (data) {
          const resApi = await OrderAPI.stateHistoryWarehouse(data?.id)
          if (resApi.Status) {
            setDataHistory(resApi?.Data?.data)
          }
        }
      } catch (err) {
        console.log(err)
      }
      setFetching(false)
    }
  }, [data?.id])


  const renderStateHistory = (state, metaData?) => {
    const { t } = useTranslation();

    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      return t('new');
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE) {
      return (
        <Trans i18nKey="history_action_waiting" values={{ name: metaData?.assign_to_warehouse_name }}>
          Giao cho <span className="text-blue-600">{metaData?.assign_to_warehouse_name}</span> xử lý
        </Trans>
      );
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED) {
      return (
        <Trans i18nKey="history_action_rejected" values={{ name: metaData?.assign_to_warehouse_name }}>
          <span className="text-blue-600">{metaData?.assign_to_warehouse_name}</span> từ chối xử lý
        </Trans>
      );
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED) {
      return (
        <Trans i18nKey="history_action_rollbacked" values={{ name: metaData?.revoked_from_warehouse_name }}>
          Thu hồi <span className="text-blue-600">{metaData?.revoked_from_warehouse_name}</span>
        </Trans>
      );
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED) {
      return (
        <Trans i18nKey="history_action_acceptted" values={{ name: metaData?.assign_to_warehouse_name }}>
          <span className="text-blue-600">{metaData?.assign_to_warehouse_name}</span> đồng ý tiếp nhận
        </Trans>
      );
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_DONE) {
      return t('history_action_done');
    }
    if (state === STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED) {
      return t('history_action_cancelled');
    }
    return t('not_determined');
  };

  const renderOrderState = (state) => {
    switch (state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return { label: tProcess("new"), color: "text-blue-600" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return { label: tProcess("waiting_response_status"), color: "text-orange-400" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return { label: tProcess("rejected"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return { label: tProcess("rollbacked"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
        return { label: tProcess("cancel_status"), color: "text-gray-500" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
        return { label: tProcess("accept_status"), color: "text-green-500" }
      default:
        return { label: tProcess("waiting_response_status"), color: "text-orange-400" }
    }
  }

  return (
    <div>
      <LabelOrderDetail icon="storehouse-outline" label="warehouse_handling_coordination" />
      {!isFetching && data?.type?.find(x => x === ORDER_TYPE.TYPE_POS) && <EmptyWarehouseHandlingCoordination />}
      {!isFetching && data?.type?.find(x => x !== ORDER_TYPE.TYPE_POS) &&
        <>
          <div className="flex flex-col gap-2 mx-3 mt-2.5 text-gray-900 text-lmd ">
            <div className="flex items-center gap-1 text-gray-700">
              <span>{t('reception_day')}:</span>
              {dataHistory?.[0]?.created_at ?
                <span>{moment(dataHistory?.[0]?.created_at).format("DD/MM/YYYY")}</span> :
                <span>{t('no_information')}</span>
              }
            </div>
            <div className="flex items-center gap-1 text-gray-700">
              <span>{t('current_status')}:</span>
              <span className={renderOrderState(data?.state).color}>{renderOrderState(data?.state).label}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-700 pb-2.5 border-b-[2px] border-dashed border-gray-100">
              <span className="text-gray-700">{t('asign_to_warehouse')}:</span>
              <span className="font-medium">{dataHistory?.[0]?.meta_data?.assign_to_warehouse_name ? dataHistory?.[dataHistory?.length - 1]?.meta_data?.assign_to_warehouse_name : t('not_determined')}</span>
            </div>
          </div >
          <ProcessingCoordinationHistory dataHistory={dataHistory} renderStateHistory={renderStateHistory} />
        </>}
      {(!isFetching && dataHistory?.length === 0) &&
        <div className="h-[68px] flex items-center justify-center text-lmd text-gray-500">
          {t('no_information')}
        </div>
      }
      {isFetching &&
        <div className="h-[68px] flex items-center justify-center">
          <Loading />
        </div>
      }
    </div>
  )
})
