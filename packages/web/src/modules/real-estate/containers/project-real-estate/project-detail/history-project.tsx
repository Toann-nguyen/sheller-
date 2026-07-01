import { useTranslation } from "react-i18next";
import { LabelInTabProfession } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/label-in-tab";

export const HistoryProjectDetail = () => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataFilter = [
    {
      id: 1,
      label: t('all')
    },
    {
      id: 2,
      label: t('call')
    },
    {
      id: 3,
      label: t('chat')
    },
    {
      id: 4,
      label: t('book')
    },
    {
      id: 5,
      label: t('check_in_schedule')
    },
    {
      id: 6,
      label: t('policy')
    },
  ]

  return <div className="text-lmd text-gray-700">
    <LabelInTabProfession
      icon={"history-outline"}
      label={t('history')}
    />
    <div className="h-12 flex items-center px-3 gap-2 border-b border-gray-100">
      {dataFilter?.map(item => (
        <div key={item.id} className="flex flex-none items-center justify-between text-lmd text-blue-600 bg-blue-50 rounded-full px-2.5 py-1 cursor-pointer">
          {item.label}
        </div>
      ))}
    </div>
    <div className="h-[150px] flex items-center justify-center text-gray-500">
      {t('no_history')}
    </div>
  </div>
}
