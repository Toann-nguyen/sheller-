import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from 'core-common';
import { ProductListingsContextType } from 'core-modules';
import { IProduct } from 'core-server';
import moment from 'moment';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ButtonBase, CheckBox, IconBase, ImageView } from 'web-components';
interface IProps {
    item: IProduct;
    context?: any;
}
export const ItemProduct = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { dataSelect, setDataSelect, setItemUpdate, setCreate } = useContext(
        context
    ) as ProductListingsContextType;
    const [t, i18n, ready] = useTranslation('product');
    const navigate = useNavigate();

    const onChecked = (item) => {
        let res = dataSelect.find(x => x.id === item.id);
        if (res) {
            setDataSelect(dataSelect.filter(x => x.id !== item.id));
        } else {
            setDataSelect([...dataSelect, item]);
        }
    }

    const onUpdateProduct = (e) => {
        e.stopPropagation();
        setItemUpdate(item)
        setCreate(true);
    }

    return (
        <div
            ref={divRef}
            className={classNames(' flex flex-row group2 pl-3 w-full hover:bg-gray-50 cursor-pointer')}
        >
            <div className="w-full relative pr-3 py-2" >
                <div className="w-full flex flex-row flex-none items-center">
                    <div className="flex-1" onClick={() => navigate(`/product/product_list/${item.id}`)}>
                        <div className="w-full flex flex-row space-x-3 items-start justify-start">
                            <div className="w-[100px] h-[100px]  bg-white rounded flex justify-center items-center">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='object-contain w-[100px] h-[100px]' />
                                    :
                                    <img src={item.logo} />
                                }
                            </div>
                            <div className="flex flex-col space-y-1">
                                <span className='font-medium text-black mb-1'>{item?.name}</span>
                                <span className='text-lxs text-gray-700'>{t('sku')}: {item?.sku}</span>
                                <span className='text-lxs text-gray-700'>{t('barcode')}: {item?.barcode}</span>
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon='tag-outline' size={12} />
                                    <span className='text-lxs text-gray-700'>{t('category1')}: {item.categories?.map(x => x.name).join(', ')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-row items-center">
                        <div className="flex-1">
                            {/* {item?.price_settings && item?.price_settings.length === 0 &&
                                <div className="w-full flex flex-col items-center justify-center">
                                    <span className='font-medium text-yellow-300'>{t('not_price')}</span>
                                    <button className='text-lsm italic text-blue-400'>
                                        {t('create_price_now')}
                                    </button>
                                </div>
                            } */}
                            {item?.price_settings && item?.price_settings.length > 0 &&
                                <div className="w-full flex flex-col items-center justify-center">
                                    {item?.price_settings.length === 1 &&
                                        <span className='font-medium text-gray-900'>{currencyFormat(item.price_settings[0].price)} {CURRENCY_MONEY.VND}</span>
                                    }
                                    {item?.price_settings && item?.price_settings.length > 1 &&
                                        <span className='font-medium text-gray-900'>
                                            {currencyFormat(item.price_settings[0].price)} {CURRENCY_MONEY.VND} -  {currencyFormat(item!.price_settings!.at(-1)!.price)} {CURRENCY_MONEY.VND}
                                        </span>
                                    }
                                    <div className='flex flex-row space-x-4'>
                                        <button className='text-lsm italic text-blue-400'>
                                            {t('view_detail_price')}
                                        </button>
                                        <button className='text-lsm italic text-blue-400'>
                                            {t('change_price')}
                                        </button>
                                    </div>
                                </div>
                            }
                        </div>
                        <div className='flex-1 group2-hover:visible group2-focus-within:visible invisible'>
                            <div className="flex justify-end">
                                {checkPermission(GroupCodeKey.product)?.find(x => x === PermissionShortKey.update) &&
                                    <div className="flex flex-col items-center">
                                        <ButtonBase template='ActionBlueOutline'
                                            size='xs'
                                            iconLeft='reload1-outline'
                                            onClick={onUpdateProduct}
                                        >
                                            <span>{t('update')}</span>
                                        </ButtonBase>
                                        <span className='text-lsm'>{t('last_time')}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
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
                                } */}
                                {/* <button>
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
