import { ProductsInWarehouseContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    context: any;
}
export const FilterProductInWareHouse = observer(({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(context) as ProductsInWarehouseContextType;


    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('category')}:</span>
                <div className='flex flex-row items-center space-x-2'>

                </div>
            </div>
            {isShowFilter &&
                <div className='flex flex-row items-center'>
                </div>
            }
        </div>
    );
});
