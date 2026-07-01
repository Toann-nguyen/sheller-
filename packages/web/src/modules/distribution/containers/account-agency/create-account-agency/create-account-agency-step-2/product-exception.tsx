import { observer } from "mobx-react"
import { useTranslation } from "react-i18next";


export const ProductException = observer(() => {
    const [t] = useTranslation('distribution-account-agency');
    return (
        <div className="m-3 p-3 border rounded-sm">
            <div>
                <span className="text-gray-700 text-llg font-medium">{t('exception')}</span>
            </div>
            <div className="flex items-center justify-center">
                <span className="text-gray-500">{t('product_not_found')}</span>
            </div>
        </div>
    )
})