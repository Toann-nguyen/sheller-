import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ApprovalProjectHeader = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });

  return (
    <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b border-gray-100">
      <span className="text-lg font-medium">{t("approval_project")}</span>
    </div>
  );
})
