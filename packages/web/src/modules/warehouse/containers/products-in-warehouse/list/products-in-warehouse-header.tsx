import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
}

export const ProductsInWarehouseHeader = observer((props: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
        </div>
    );
})