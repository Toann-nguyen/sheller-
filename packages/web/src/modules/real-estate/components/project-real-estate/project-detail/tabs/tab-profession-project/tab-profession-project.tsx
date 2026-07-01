import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { InteractProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/interact-project-detail";
import { TrackerProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs/tab-profession-project/tracker-project-detail";
import { HistoryProjectDetail } from "src/modules/real-estate/containers/project-real-estate/project-detail/history-project";

export const TabProfessionProject = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="flex flex-col gap-3 mb-[200px]">
    <TrackerProjectDetail />
    <InteractProjectDetail />
    <HistoryProjectDetail />
  </div>
})
