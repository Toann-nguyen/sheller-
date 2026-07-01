import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { ProductListingsContextType } from 'core-modules';
import { IProduct } from 'core-server';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ImageView } from 'web-components';
interface IProps {
    item: IProduct;
    context?: any;
}
export const ItemProductGrid = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataSelect, setDataSelect, setItemUpdate, setCreate } = useContext(
        context
    ) as ProductListingsContextType;
    const [t, i18n, ready] = useTranslation('product');
    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/product/product_list/${item.id}`)}
            ref={divRef}
            className={classNames(' flex flex-col w-[192px] h-[371px] border-gray-100 border hover:shadow-lg space-y-2.5 cursor-pointer')}
        >
            <div className="w-full h-[195px]  bg-white flex justify-center items-center">
                {item.image_ids && item.image_ids.length > 0 ?
                    <ImageView id={item.image_ids[0]} className='object-cover w-full h-[195px] ' />
                    :
                    <img src={item.logo} className='object-cover w-full h-[195px] ' />
                }
            </div>
            <div className='flex flex-col px-3 pb-3 h-full'>
                <div className='h-10'>
                    <span className='font-medium text-llg line-clamp-2'>{item?.name}</span>
                </div>
                <span className='text-lmd text-gray-500'>{t("sold")}: 0</span>
                <div className='h-full flex flex-col'>

                </div>
                <div className="">
                    {item?.price_settings && item?.price_settings.length > 0 &&
                        <div className="w-full flex flex-col">
                            {item?.price_settings.length === 1 &&
                                <span className='text-gray-700'>{currencyFormat(item.price_settings[0].price)} {CURRENCY_MONEY.VND}</span>
                            }
                        </div>
                    }
                </div>
            </div>
        </div>
    );
};
