import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelInTabProfession } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/label-in-tab";

export const TrackerProjectDetail = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div className="text-lmd text-gray-700">
    <LabelInTabProfession
      icon={"tracker-outline"}
      label={t('follow')}
    />
    <div className="h-[60px] flex items-center justify-center text-gray-500">
      {t('there_are_no_trackers_yet')}
    </div>
  </div>
})
