import { useTranslation } from "react-i18next";

export const HeaderCreateFloorContent = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return (
    <div className="w-full flex border-y border-gray-100">
      <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100 font-medium">
        {t('floor_name')}
      </div>
      <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100 font-medium">
        {t('floor_code')}
      </div>
      <div className="w-[134px] h-[64px] flex-none flex items-center px-4 border-r border-gray-100 font-medium">
        {t('area')} (m2)
      </div>
      <div className="w-full flex flex-col">
        <div className="h-8 flex-none flex items-center justify-center border-b border-gray-100 font-medium">{t('intended_use')}</div>
        <div className="h-full flex flex-row font-medium">
          <div className="w-1/4 h-full flex items-center justify-center border-r border-gray-100">{t('to_stay')}</div>
          <div className="w-1/4 h-full flex items-center justify-center border-r border-gray-100">{t('park_the_car')}</div>
          <div className="w-1/4 h-full flex items-center justify-center border-r border-gray-100">{t('service_trade_short')}</div>
          <div className="w-1/4 h-full flex items-center justify-center">{t('other')}</div>
        </div>
      </div>
    </div>
  )
}
