import { useTranslation } from "react-i18next";

export const ItemProductHeader = () => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });

    return (
        <div className="w-full flex flex-row items-center bg-blue-50 px-3 py-[6px] space-x-6">
            <div className="w-1/12">
                <span className="font-medium text-lmd text-black">{t('stt')}</span>
            </div>
            <div className="w-4/12">
                <span className="font-medium text-lmd text-black">{t('product_name')}</span>
            </div>
            <div className="w-2/12">
                <span className="font-medium text-lmd text-black">{t('vendor')}</span>
            </div>
            <div className="w-5/12">
                <div className="w-full flex flex-row space-x-6">
                    <div className="w-3/12">
                        <span className="font-medium text-lmd text-black">{t('unit')}</span>
                    </div>
                    <div className="w-3/12 flex justify-end">
                        <span className="font-medium text-lmd text-black">{t('quantity')}</span>
                    </div>
                    <div className="w-3/12 flex justify-end">
                        <span className="font-medium text-lmd text-black">{t('price')}</span>
                    </div>
                    <div className="w-3/12 flex justify-end pr-6">
                        <span className="font-medium text-lmd text-black">{t('total_price')}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}