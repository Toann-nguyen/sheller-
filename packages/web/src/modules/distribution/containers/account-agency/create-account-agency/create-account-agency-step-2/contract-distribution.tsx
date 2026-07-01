import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

export const ContractDistribution = observer(() => {
    const [t] = useTranslation('distribution-account-agency');
    return (
        <div className="m-3 p-3 border rounded-sm">
            <div className="flex justify-between">
                <span className="text-gray-700 text-llg font-medium">{t('distribution_contract')}</span>
                <ButtonBase
                    label={t('add') || ''}
                    size='xs'
                    template='ActionBlueNoBorder'
                    className="rounded-sm"
                    iconLeft='add-outline'
                    onClick={() => {
                    }}
                />
            </div>
            <div className="flex items-center justify-center">
                    <span className="text-gray-500">{t('contract_not_found')}</span>
            </div>
        </div>
    )
})
