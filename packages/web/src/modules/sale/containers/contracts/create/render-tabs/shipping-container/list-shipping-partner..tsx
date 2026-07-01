import classNames from 'classnames';
import { currencyFormat, currencyFormatToInt } from 'core-common';
import { SHIPPING_INTERGRATE, ShippingPartnerModel } from "core-model";
import { useCreateContractssContext } from 'core-modules';
import { ShippingAPI } from 'core-server';
import { observer } from "mobx-react";
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageView, Loading } from 'web-components';

interface Iprops {
    context?: any
}

export const ListShippingPartner = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation('contracts');
    const { data } = useCreateContractssContext()
    const [listShipPartner, setListShipPartner] = useState<ShippingPartnerModel[]>([])
    const [fetching, onFeatching] = useState<boolean>(false);

    useMemo(async () => {
        onFeatching(true)
        let res = await ShippingAPI.listShipping({
            page_size: 100,
            is_active: "1"
        });
        if (res.Status) {
            setListShipPartner(res.Data.data)
        }
        onFeatching(false)
    }, [])

    return (
        <div className='flex flex-col w-full space-y-3'>
            <div className='font-medium'>
                <span>{t("shipping_partner")} ({t("expected_cost")})</span>
            </div>
            {!fetching && listShipPartner.length > 0 && <div className='flex flex-row w-full max-h-[115px] overflow-y-auto flex-wrap gap-2'>
                {listShipPartner.map((item, index) => (
                    <button
                        key={index}
                        className={classNames(
                            'flex w-20 h-[54px] relative border-[1px] rounded-sm',
                            { 'border-blue-600': item.business_code == data.shipping_partner_code },
                            { 'border-gray-100': item.business_code != data.shipping_partner_code }
                        )}
                        onClick={() => {
                            data.shipping_partner_code = item.business_code
                            data.ship_vendor_id = item.id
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
                                    ' visible absolute bottom-0 bg-green-500': item.business_code == data.shipping_partner_code
                                },
                                {
                                    ' visible absolute bottom-0 bg-gray-400': item.business_code != data.shipping_partner_code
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
            </div>}
            {fetching && <div className='flex flex-row items-center w-full h-[115px] justify-center'>
                <Loading />
            </div>}
            <div className='flex flex-row  space-x-2 items-center'>
                <span className=''>{t("shipping_fee")}:</span>
                <input
                    value={currencyFormat((data.shipping_fee))}
                    className="outline-none w-[150px] font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                    onChange={(e) => {
                        data.shipping_fee = isNaN(currencyFormatToInt(e.target.value) as any) ? 0 : currencyFormatToInt(e.target.value)
                    }}
                />
            </div>
        </div>
    )
})