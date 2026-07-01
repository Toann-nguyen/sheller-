import { useTranslation } from "react-i18next"

export const HeaderCreateAccountAgency = () => {
  const [t] = useTranslation("distribution-account-agency")
  return <div className="h-12 flex items-center px-3 text-llg font-medium text-gray-900 border-b border-gray-100">
    <span>{t('header_create_account')}</span>
  </div>
}