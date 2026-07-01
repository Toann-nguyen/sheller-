import { ProductsInWarehouseContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
interface IProps {
    context: any;
}
export const HeaderLeftItemProductInWarehouse = ({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data } = useContext(context) as ProductsInWarehouseContextType;
    return (
        <div className=' flex flex-row sticky top-0 left-0 z-10'>
            <div className='w-[486px] h-[64px] bg-white flex-none border-b border-r flex flex-row items-center px-3'>
                <span>{t("products")}</span>
            </div>
            <div className='w-[162px] h-[64px] bg-gray-50 flex-none flex flex-col justify-center items-center border-b border-r'>
                <span className='font-medium'>{t("total_product")}</span>
            </div>
        </div>
    );
};
