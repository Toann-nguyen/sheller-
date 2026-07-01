import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";
import { IconBase } from "web-components";

export const LimitationProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"none-outline"}
      label={'limitation'}
    />
    <div className="grid grid-cols-3 p-3 gap-3 text-lmd text-gray-700">
      <div className="flex items-center gap-1">
        <IconBase icon="pet-outline" size={16} color="currentColor" />
        <span>Nuôi thú cưng</span>
      </div>
    </div>
  </div>
})
