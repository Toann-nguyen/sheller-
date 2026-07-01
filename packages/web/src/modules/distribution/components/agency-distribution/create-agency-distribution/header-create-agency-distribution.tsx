import { useTranslation } from "react-i18next"

export const HeaderCreateAgencyDistribution = () => {
  const [t] = useTranslation("distribution-agency")
  return <div className="h-12 flex items-center px-3 text-llg font-medium text-gray-900 border-b border-gray-100">
    <span>{t('header')}</span>
  </div>
}