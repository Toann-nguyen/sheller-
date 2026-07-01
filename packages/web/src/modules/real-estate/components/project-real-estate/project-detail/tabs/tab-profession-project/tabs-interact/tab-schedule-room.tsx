import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TabScheduleRoomInteractProfessingProject = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const renderStatus = (status) => {
    switch (status) {
      case 1:
        return <div className="flex-none px-2 py-1 rounded-full text-yellow-400 bg-yellow-100">{t('not_received_yet')}</div>
      case 2:
        return <div className="flex-none px-2 py-1 rounded-full text-red-300 bg-red-50">{t('over_due')}</div>
      case 3:
        return <div className="flex-none px-2 py-1 rounded-full text-blue-600 bg-blue-50">{t('received')}</div>
      default:
        return undefined;
    }
  }

  return (
    <div className="flex flex-col text-lmd text-gray-700">
      <div className="w-full h-10 font-medium flex items-center border-b border-gray-100">
        <div className="flex min-w-[100px] w-[10%] flex-none px-3">{t('status')}</div>
        <div className="flex min-w-[100px] w-[10%] flex-none px-3">{t('time')}</div>
        <div className="flex min-w-[140px] w-[25%] flex-none px-3">{t('contract_type')}</div>
        <div className="flex min-w-[140px] w-[25%] flex-none px-3">{t('receiving_room')}</div>
        <div className="flex min-w-[200px] w-full px-3 ">{t('guests_check_in')}</div>
      </div>

      {[1, 2, 3].map((item, index) => (
        <div className="w-full h-[60px] flex items-start border-b border-gray-100">
          <div className="flex min-w-[100px] w-[10%] flex-none p-3">{renderStatus(1)}</div>
          <div className="flex min-w-[100px] w-[10%] flex-none p-3">05/10/2024</div>
          <div className="flex min-w-[140px] w-[25%] flex-none p-3">Hợp đồng 24 tháng</div>
          <div className="flex min-w-[140px] w-[25%] flex-none p-3">806 - Suite Studio (A)</div>
          <div className="flex flex-col gap-1 min-w-[200px] w-full p-3 ">
            <span>Nguyễn Quốc Khánh</span>
            <span>0334689521</span>
          </div>
        </div>
      ))}
    </div>
  )
})
