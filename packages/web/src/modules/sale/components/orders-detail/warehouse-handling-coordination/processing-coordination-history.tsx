import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const ProcessingCoordinationHistory = observer(({ dataHistory, renderStateHistory }) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  return (
    <div className="text-lmd text-gray-900 pb-2">
      <div className="px-3 py-2.5 font-medium">
        {t('processing_coordination_history')}
      </div>
      <div className="flex items-center h-8 bg-gray-50">
        <div className="min-w-[135px] w-[20%] flex-none px-3">{t('time')}</div>
        <div className="min-w-[339px] w-full flex-auto px-3">{t('action')}</div>
        <div className="min-w-[204px] w-[25%] flex-none  px-3">{t('performer')}</div>
      </div>
      <div className="flex flex-col gap-2 py-2">
        {dataHistory?.map(item => (
          <div key={item?.id} className="flex items-start text-lmd text-gray-700">
            <div className="min-w-[135px] w-[20%] flex-none px-3">{moment(item?.created_at).format("HH:mm DD/MM/YYYY")}</div>
            <div className="min-w-[339px] w-full flex-auto px-3 line-clamp-2"> {renderStateHistory(item?.state, item?.meta_data)}</div>
            <div className="min-w-[204px] w-[25%] flex-none  px-3">{item?.created_by_name}</div>
          </div>
        ))}
      </div>
    </div>
  )
})
