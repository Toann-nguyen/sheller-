import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const CurrentPolicies = () => {
    const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

    const renderIcon = (key) => {
        switch (key) {
            case 1:
                return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
                    <span className="text-[8px] leading-[8px] font-semibold">C</span>
                </div>
            case 2:
                return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
                    <span className="text-[8px] leading-[8px] font-semibold">R</span>
                </div>
            default:
                return undefined
        }
    }

    const renderCat = (idCat) => {
        switch (idCat) {
            case 1:
                return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
                    <IconBase icon="penthouse-outline" size={16} color="currentColor" />
                    <span>{t('penhouse')}</span>
                </div>
            case 2:
                return <div className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
                    <IconBase icon="penthouse-outline" size={16} color="currentColor" />
                    <span>{t('penhouse')}</span>
                </div>
            default:
                return undefined
        }
    }

    const renderStatus = () => {
        return <span className="text-lmd font-medium text-green-500">{t('exploiting')} (30 {t('day')})</span>
    }

    return (
        <div className="text-lmd h-[68px] flex flex-col gap-1.5 bg-gray-50 px-4 py-3">
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-llg text-gray-900 font-medium">#ĐXKT202402070001 - (DIM_5134) 43 Thạch Mỹ Lợi</span>
                    {renderIcon(1)}
                    {renderCat(1)}
                </div>
                {renderStatus()}
            </div>
            <div className="text-gray-700">
                {t('expected_exploitation')}: 01/08/2024 - 31/12/2024
            </div>
        </div>
    )
}
