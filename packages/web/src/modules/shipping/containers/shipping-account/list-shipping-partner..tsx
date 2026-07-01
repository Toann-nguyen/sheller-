import classNames from 'classnames';
import { SHIPPING_INTERGRATE } from "core-model";
import { ShippingAccountContextType, useCreateShippingAccountContext } from 'core-modules';
import { ShippingAPI } from 'core-server';
import { observer } from "mobx-react";
import { useContext, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase, ImageView, Loading } from 'web-components';

interface Iprops {
    context: any
}

export const ListShippingPartner = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping');
    const { data } = useCreateShippingAccountContext()
    const { itemUpdate, isCreate } = useContext(context) as ShippingAccountContextType
    const [fetching, onFeatching] = useState<boolean>(false);

    useMemo(async () => {
        if (isCreate) {
            onFeatching(true)
            let res = await ShippingAPI.listShipping({
                page_size: 100,
                is_active: "1"
            });
            if (res.Status) {
                data.listShippingPartner = res.Data.data
                if (itemUpdate) {
                    let findPartner = data.listShippingPartner.find(el => el.id == itemUpdate?.ship_vendor?.id)
                    if (findPartner) {
                        data.shipping_partner_select = findPartner
                    }
                }
            }
            onFeatching(false)
        }
    }, [isCreate, itemUpdate])

    return (
        <div className='flex flex-col mb-3 w-full'>
            <div className='flex flex-row items-center space-x-2 mb-3'>
                <div className='w-6 h-6 rounded-full flex-none text-lmd  bg-blue-300'>
                    <div className='flex items-center justify-center text-white font-medium w-full h-full'>
                        1
                    </div>
                </div>
                <span className='text-llg font-medium text-black'>{t('create_lable_1')}</span>
            </div>
            {!fetching && data.listShippingPartner.length > 0 && <div className='flex flex-row w-full max-h-[115px] overflow-y-auto flex-wrap gap-2 pl-8'>
                {data.listShippingPartner.map((item, index) => (
                    <button
                        className={classNames(
                            'flex w-20 h-[54px] relative border-[1px] rounded-sm',
                            { 'border-blue-600': item.id == data.shipping_partner_select?.id },
                            { 'border-gray-100': item.id != data.shipping_partner_select?.id }
                        )}
                        onClick={() => {

                            data.shipping_partner_select = item
                        }}
                    >
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]}
                                className={classNames(
                                    'w-20 h-10 absolute border-none',
                                    { '  top-0': item.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED },
                                    {
                                        ' top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2':
                                            item.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED
                                    }
                                )}
                            />
                            :
                            <img
                                className={classNames(
                                    'w-20 h-10 absolute',
                                    { '  top-0': item.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED },
                                    {
                                        ' top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2':
                                            item.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED
                                    }
                                )}
                                src={"/images/logo.png"} />
                        }

                        <div
                            className={classNames(
                                'flex-none w-full  h-[14px] ',
                                {
                                    ' visible absolute bottom-0 bg-green-500': item.id == data.shipping_partner_select?.id
                                },
                                {
                                    ' visible absolute bottom-0 bg-gray-400': item.id != data.shipping_partner_select?.id
                                },
                                { invisible: item.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED }
                            )}
                        >
                            <div className='flex w-full h-full items-center justify-center'>
                                <span className='text-lsm text-white'>{t('connect')}</span>
                            </div>
                        </div>
                    </button>
                ))}
                <div className='flex-none  w-20 h-[54px]'>
                    <button
                        className={classNames(
                            'flex flex-col w-full h-full items-center justify-center border-[1px] rounded-sm',
                        )}
                        disabled={!!itemUpdate}
                        onClick={() => {
                        }}
                    >
                        <IconBase
                            icon='delivery'
                            size={16}
                            color={itemUpdate ? Colors.gray[300] : Colors.blue[600]}
                        />
                        <span className='text-lsm'>{t('other')}</span>
                    </button>
                </div>
            </div>}
            {fetching && <div className='flex flex-row items-center w-full h-[115px] justify-center'>
                <Loading />
            </div>}
            {data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED && (
                <div className='flex flex-col pl-8 mt-[11px]'>
                    <span className='text-lxs text-red-300 indent-2'>{t('err_create_shipping_1')}</span>
                    <span className='text-lxs text-red-300 indent-2'>{t('err_create_shipping_2')}</span>
                </div>
            )}
        </div>
    )
})