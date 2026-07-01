import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelInTabProfession } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/label-in-tab";
import { TabsInteractProfessionProject } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tabs-interact/tabs-interact";

export const InteractProjectDetail = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div className="text-lmd text-gray-700">
    <LabelInTabProfession
      icon={"takecare-outline"}
      label={t('interact')}
    />
    <TabsInteractProfessionProject />
  </div>
})
