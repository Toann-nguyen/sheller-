import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { EmptyData } from "src/modules/real-estate/components/project-real-estate/project-detail/empty-data";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";

export const ContactHistoryProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"history-outline"}
      label={'contact_history'}
    />
    <EmptyData />
  </div>
})
