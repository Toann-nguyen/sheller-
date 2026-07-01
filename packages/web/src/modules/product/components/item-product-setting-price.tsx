import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from 'core-common';
import { ProductPriceSettingContextType } from 'core-modules';
import { IProduct } from 'core-server';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, CheckBox, IconBase, ImageView } from 'web-components';
interface IProps {
    item: IProduct;
    context?: any;
}
export const ItemProductSettingPrice = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataView, dataSelect, setDataSelect, setItemUpdate, setCreate } = useContext(
        context
    ) as ProductPriceSettingContextType;
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'setting_price' });

    let isHidden = dataView.length > 0;

    const onChecked = (item) => {
        let res = dataSelect.find(x => x.id === item.id);
        if (res) {
            setDataSelect(dataSelect.filter(x => x.id !== item.id));
        } else {
            setDataSelect([...dataSelect, item]);
        }
    }

    const onUpdateSettingPrice = () => {
        setItemUpdate(item)
        setCreate(true);
    }

    var sortedProducts = item?.price_settings?.sort(function (a, b) {
        return a.price! - b.price!;
    });
    let lowestPrice = 0;
    let highestPrice = 0;
    if (sortedProducts && sortedProducts?.length > 0) {
        lowestPrice = sortedProducts[0]?.price || 0;
        highestPrice = sortedProducts[sortedProducts.length - 1].price || 0;
    }

    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2 pl-3 w-full hover:bg-gray-50')}
        >
            <div className="w-full relative pr-3 py-2">
                <div className="w-full flex flex-row flex-none items-center space-x-5">
                    <div className="flex-1 flex flex-row justify-between space-x-5">
                        <div className="flex flex-row space-x-[6px] items-start justify-start">
                            <div className="w-[100px] h-[100px]  bg-white rounded flex justify-center items-center">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='object-contain w-[100px] h-[100px]' />
                                    :
                                    <img src={item.logo} />
                                }
                            </div>
                            <div className="flex flex-col">
                                <span className='font-medium text-black'>{item?.name}</span>
                                <span className='text-lxs text-black'>{t('sku')}: {item?.sku}</span>
                                <span className='text-lxs text-black'>{t('barcode')}: {item?.barcode}</span>
                                <div className="flex flex-row space-x-1">
                                    <IconBase icon='tag-outline' size={12} />
                                    <span className='text-lxs'>{t('category')}: {item.categories?.map(x => x.name).join(', ')}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            {/* <span className='text-lxs text-gray-500'>{t('each')} ({CURRENCY_MONEY.VND})</span>
                            <span className='text-lmd text-gray-900'>{currencyFormat('10000000')}</span> */}
                        </div>
                    </div>
                    <div className="flex-1 flex flex-row items-center">
                        <div className="flex-1">
                            {item?.price_settings && item?.price_settings.length === 0 &&
                                <div className="w-full flex flex-col items-center justify-center">
                                    <span className='font-medium text-yellow-300'>{t('not_price')}</span>
                                    <button
                                        onClick={onUpdateSettingPrice}
                                        className='text-lsm italic text-blue-400'>
                                        {t('setting_now')}
                                    </button>
                                </div>
                            }
                            {item?.price_settings && item?.price_settings.length > 0 &&
                                <div className="w-full flex flex-col items-center justify-center">
                                    {item?.price_settings.length === 1 &&
                                        <span className='font-medium text-gray-900'>{currencyFormat(lowestPrice)}</span>
                                    }
                                    {item?.price_settings.length > 1 &&
                                        <span className='font-medium text-gray-900'>
                                            {currencyFormat(item.price_settings[0].price)} -  {currencyFormat(highestPrice)}
                                        </span>
                                    }
                                    <button className='text-lsm italic text-blue-400'>
                                        {t('detail')}
                                    </button>
                                </div>
                            }
                        </div>
                        <div className='flex-1 group2-hover:visible group2-focus-within:visible invisible'>
                            <div className="flex justify-end">
                                {checkPermission(GroupCodeKey.product_price)?.find(x => x === PermissionShortKey.update || x === PermissionShortKey.add) &&
                                    <div className="flex flex-col items-center">
                                        <ButtonBase template='ActionBlueOutline'
                                            size='xs'
                                            iconLeft='reload1-outline'
                                            onClick={onUpdateSettingPrice}
                                        >
                                            <span>{t('update')}</span>
                                        </ButtonBase>
                                        {/* <span className='text-lsm'>{t('last_time')}: {ite}</span> */}
                                    </div>
                                }
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="w-full flex flex-row justify-end items-center space-x-[34px]">
                                <CheckBox primary
                                    checked={dataSelect.includes(item) ? true : false}
                                    onChange={() => onChecked(item)}
                                />
                                {/* {item?.is_active === 1 ?
                                    <button>
                                        <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                                    </button>
                                    :
                                    <button>
                                        <IconBase icon='switchoff' size={'20px'} color={Colors.gray[200]} />
                                    </button>
                                }
                                <button>
                                    <IconBase icon='delete-outline' size={16} />
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
