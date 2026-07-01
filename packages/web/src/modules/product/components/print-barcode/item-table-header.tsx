import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ItemTableHeader = observer(() => {
    const [t] = useTranslation('product', { keyPrefix: 'print_barcode_product' });

    return (
        <div className="w-full flex flex-row items-center bg-blue-50 px-3 py-[6px]">
            <div className="w-[60px] flex-none">
                <span className="font-medium text-lmd text-black">{t('stt')}</span>
            </div>
            <div className="flex-1">
                <span className="font-medium text-lmd text-black capitalize">{t('product')}</span>
            </div>
            <div className="flex-1">
                <span className="font-medium text-lmd text-black">{t('barcode2')}/{t('barcode')}</span>
            </div>
            <div className="flex-1 flex justify-end">
                <span className="font-medium text-lmd text-black px-4">{t('tem_qty')}</span>
            </div>
            <div className="flex-1 flex justify-end">
                <span className="font-medium text-lmd text-black px-4">{t('price')}</span>
            </div>
            <div className="w-[60px] flex-none" />
        </div>
    )
})