import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const ContentCreateProjectDetailStep3 = observer(() => {

  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return (
    <div className="h-[400px] w-full flex flex-col justify-center items-center gap-3 text-lmd text-gray-700 p-3">
      <IconBase icon="verified-outline" size={60} color={Colors.green[500]} />
      <span>{t('completed_project_information')}</span>
    </div>
  )
})
