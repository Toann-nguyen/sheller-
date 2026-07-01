import { getColorFromId } from "core-common";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { OrderAPI, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";

export const HandoverHistoryOrderDetail = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [dataHistory, setDataHistory] = useState<any>([])
  const [isFetching, setFetching] = useState(false)
  const { data } = useProcessingDetailOrderV3Context();
  useMemo(async () => {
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
  }, [data?.id])

  return (
    <div className="flex-none w-[414px] h-full mt-3 border border-gray-100 rounded-sm">
      {isFetching &&
        <>
          <div className="flex items-center gap-2 text-gray-900 p-3 bg-gray-50">
            <IconBase icon="history-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t('handover_history')}</span>
          </div>
          <div className="w-full h-[156px] flex items-center justify-center">
            <Loading />
          </div>
        </>
      }
      {!isFetching && dataHistory?.length === 0 && <></>}
      {!isFetching && dataHistory?.length > 0 && <>
        <div className="flex items-center gap-2 text-gray-900 p-3 bg-gray-50">
          <IconBase icon="history-outline" size={20} color="currentColor" />
          <span className="text-llg font-medium">{t('handover_history')}</span>
        </div>
        <div className="flex flex-col py-4 px-3 text-lmd text-gray-700">
          {dataHistory?.map(item => (
            <ItemTaskHistory item={item} />
          ))}
        </div>
      </>}
    </div>
  )
});

const ItemTaskHistory = observer(({ item }) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  function formatDate(assignAt) {
    const date = moment(assignAt);
    const currentYear = moment().year();

    if (date.year() === currentYear) {
      return date.format('DD [tháng] MM');
    } else {
      return date.format('DD [tháng] MM [năm] YYYY');
    }
  }

  const renderStateHistory = (state, createdName, metaData) => {
    const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  
    const renderText = (key, values?: any) => (
      <span className="">
        <Trans
        t={t}
          i18nKey={key}
          values={values}
          components={{
            0: <span className="text-blue-500 font-medium" />,  // Color for createdName
            1: <span className="text-blue-500 font-medium" />,  // Color for warehouseName
          }}
        />
      </span>
    );
  
    switch (state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return renderText('new');
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return renderText('history_action_waiting_processing', {
          createdName: createdName,
          warehouseName: metaData?.assign_to_warehouse_name,
        });
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return renderText('history_action_rejected_processing', {
          warehouseName: metaData?.assign_to_warehouse_name,
        });
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return renderText('history_action_rollbacked_processing', {
          createdName: createdName,
          warehouseName: metaData?.revoked_from_warehouse_name,
        });
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
        return renderText('history_action_accepted_processing', {
          createdName: "234324",
          warehouseName: metaData?.assign_to_warehouse_name,
        });
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_DONE:
        return renderText('history_action_done_processing');
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
        return renderText('history_action_cancelled_processing');
      default:
        return renderText('not_determined');
    }
  };
  


  return (
    <div className="w-full">
      <div className="flex flex-row gap-2 text-gray-700">
        <div className="flex flex-col items-center pt-1">
          <div className="w-2 h-2 flex-none rounded-full bg-gray-500 text-white flex items-center justify-center">
          </div>
          <div className="h-full border-r border-gray-200"></div>
        </div>
        <div className="w-full pb-4">
          <div className="flex flex-col gap-2">
            <div className="text-gray-900 text-lmd font-medium">{formatDate(item?.assign_at)}</div>
            <div className="w-full flex flex-col gap-2">
              <div className="flex items-start gap-2 p-3 border border-gray-100 rounded-[4px]">
                <div style={{ backgroundColor: getColorFromId(item?.created_by_id) }}
                  className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                  <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="text-llg text-gray-900 ">
                    {renderStateHistory(item?.state, item?.created_by_name, item?.meta_data)}
                    {/* <span>xử lý</span> */}
                  </div>
                  <div className="flex items-center gap-3 text-lxs text-gray-500">
                    <div className="flex items-center gap-1 w-[60px] flex-none">
                      <IconBase icon="clock-outline" size={16} color="currentColor" />
                      <div>{moment(item?.created_at).format("HH:mm")}</div>
                    </div>
                    <div className="flex items-center gap-1">
                      <IconBase icon="vali-outline" size={13} color="currentColor" />
                      <div>Nhân viên kinh doanh</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div >
  )
})
