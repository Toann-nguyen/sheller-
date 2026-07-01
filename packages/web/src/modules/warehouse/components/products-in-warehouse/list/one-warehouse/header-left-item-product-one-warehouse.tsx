import { ProductsInWarehouseContextType } from 'core-modules';
import { useCoreStores } from 'core-store';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
interface IProps {
    context: any;
}
export const HeaderLeftItemProductInOneWarehouse = ({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data } = useContext(context) as ProductsInWarehouseContextType;
    const { cacheStore } = useCoreStores();
    return (
        <div className=' flex flex-row'>
            <div className='w-[486px] h-[64px] flex-none border-b border-r flex flex-row items-center px-3'>
                <span>{t("products")}</span>
            </div>
        </div>
    );
};
