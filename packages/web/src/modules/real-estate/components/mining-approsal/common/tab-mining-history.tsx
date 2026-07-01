import { MiningApprosalModel } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

interface Props {
  item?: MiningApprosalModel
}

export const TabMiningHistory = observer(({ item }: Props) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [historyExploid, setHistoryExploid] = useState<MiningApprosalModel[]>([])

  // useEffect(() => {
  //   const fetchingData = async (item) => {
  //     try {
  //       if (!item?.project_id) {
  //         return
  //       }
  //       let res = await RealEstateAPI.getListMiningApprosal({
  //         project_id: item.project_id
  //       })
  //       if (res.Status) {
  //         setHistoryExploid(res.Data.data)
  //       }
  //     } catch (error) {
  //       console.log(error)
  //     }
  //   }
  //   fetchingData(item)
  // }, [item])

  return <div className="flex flex-col w-full h-full text-lmd text-gray-700">
    <div className="flex-none w-full h-9 font-medium flex items-center bg-gray-50">
      <div className="flex w-[40px] px-3">{t('serial_short')}</div>
      <div className="flex w-[135px] flex-none px-3">{t('mining_code')}</div>
      <div className="flex w-[180px] flex-none px-3">{t('contact_number')}</div>
      <div className="flex w-[113px] flex-none px-3 ">{t('start')}</div>
      <div className="flex w-[112px] flex-none px-3 ">{t('end')}</div>
      <div className="flex w-[158px] flex-none px-3 ">{t('result')}</div>
      <div className="flex w-[135px] flex-none px-3 ">{t('status')}</div>
    </div>
    {historyExploid.length > 0 && historyExploid?.map((item, index) => (
      <div className="w-full h-9 flex items-center border-b border-gray-100">
        {/* <div className="flex w-[40px] px-3">{index +  1}</div>
        <div className="flex w-[135px] flex-none px-3">{item.code}</div>
        <div className="flex w-[180px] flex-none px-3">{}</div>
        <div className="flex w-[113px] flex-none px-3 ">{t('status')}</div>
        <div className="flex w-[112px] flex-none px-3 ">{t('status')}</div>
        <div className="flex w-[158px] flex-none px-3 ">{t('status')}</div>
        <div className="flex w-[135px] flex-none px-3 ">{t('status')}</div> */}
      </div>
    ))}
    {
      historyExploid.length == 0 &&
      <div className="w-full flex items-center justify-center h-[100px]">
        {t('no_mining_history_yet')}
      </div>
    }
  </div>
})
