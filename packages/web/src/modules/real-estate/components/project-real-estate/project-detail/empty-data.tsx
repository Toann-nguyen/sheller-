import { useTranslation } from "react-i18next";

interface IProps {
  label?: string;
}
export const EmptyData = ({ label }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div className="h-[128px] flex items-center justify-center text-lmd text-gray-500">
    {label || t('not_yet_updated')}
  </div>
}
