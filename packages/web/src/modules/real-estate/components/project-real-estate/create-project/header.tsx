import { useTranslation } from "react-i18next"

export const HeaderCreateProjectRealEstate = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" })
  return <div className="h-12 flex items-center px-3 text-llg font-medium text-gray-900 border-b border-gray-100">
    <span>{t('add_new_project')}</span>
  </div>
}
