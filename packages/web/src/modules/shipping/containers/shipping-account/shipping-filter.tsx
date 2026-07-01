import classNames from "classnames";
import { ShippingPartnerModel } from "core-model";
import { ShippingAccountContext, ShippingAccountContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectShippingPartnerVarient1 } from "src/based/containers/select-shipping-partner-variant-1";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";

export const ShippingFilterContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ShippingAccountContext) as ShippingAccountContextType;
    const [showAll, setAll] = useState(true);
    const [shippingPartnerSelect, setShippingPartner] = useState<ShippingPartnerModel[]>([])
    const onRemoveItem = (item) => {
        setShippingPartner(data => data.filter(el => el.id != item.id))
    }
    const onSelectProvince = (item) => {
        setShippingPartner([...shippingPartnerSelect, item])
    }

    useEffect(() => {
        filter.ship_vendor_id = [...shippingPartnerSelect.map(el => el.id!)].join(",")
    }, [shippingPartnerSelect])

    const handleApplyFilter = () => {
        onRefresh()
    }

    const handleUnFilter = () => {
        setShippingPartner([])

    }

    return (
        <div className="flex flex-col w-full">
            <div className='flex flex-col w-full h-auto px-3 py-2 border-t border-gray-100'>
                <div className='flex flex-row items-center mb-2'>
                    <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('payments')}:</span>
                    <button
                        className={classNames(
                            'flex items-center justify-center py-1 px-[10px] rounded-full  mr-[6px]',
                            { 'bg-gray-100 ': filter.is_cod != 1 },
                            { 'bg-blue-50 ': filter.is_cod == 1 }
                        )}
                        onClick={() => {
                            filter.is_cod = filter.is_cod == 1 ? 0 : 1;
                        }}
                    >
                        <span
                            className={classNames(
                                'text-lmd',
                                { 'text-gray-500': filter.is_cod != 1 },
                                { 'text-blue-600 font-medium': filter.is_cod == 1 }
                            )}
                        >
                            COD
                        </span>
                    </button>
                </div>
                <div className='flex flex-row items-center'>
                    <IconBase icon='delivery-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-1 mr-3'>{t('shipping_partner')}:</span>
                    <div className="flex flex-row flex-1 space-x-1 items-center">
                        {showAll && shippingPartnerSelect.length == 0 &&
                            <div className="flex flex-row">
                                <button className="px-2 w-[100px] h-[30px] py-1 relative rounded-full bg-blue-50"
                                    onClick={() => { setAll(false) }}
                                >
                                    <span className="text-lmd text-blue-600 w-full">{t('any')}</span>
                                    <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                                        <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                                    </div>
                                </button>
                            </div>
                        }

                        <div className="gap-2 flex flex-row w-full items-center">
                            {shippingPartnerSelect.length! > 0 &&
                                shippingPartnerSelect.map((item, index) =>
                                    <div className="flex flex-row" key={index}>
                                        <div className="px-2 w-[100px] h-[30px] py-1 flex justify-center relative rounded-full bg-blue-50">
                                            {item.image_ids && item.image_ids?.length > 0 ?
                                                item.image_ids && <ImageView className="max-w-full max-h-full" id={item.image_ids[0]} />
                                                :
                                                <div className="max-w-full max-h-full flex justify-center items-center flex-none">
                                                    <img src={"/images/logo.png"} />
                                                </div>
                                            }
                                            <div
                                                onClick={() => onRemoveItem(item)}
                                                className="border border-blue-600 w-4 flex cursor-pointer items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                                                <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                                            </div>
                                        </div>
                                    </div>
                                )
                            }
                            {!showAll &&
                                <SelectShippingPartnerVarient1
                                    excludeIds={shippingPartnerSelect.map(x => x.id!) || []}
                                    isFirstSearch={shippingPartnerSelect.length === 0}
                                    onSelect={(item) => {
                                        onSelectProvince(item)
                                    }}
                                    onBlur={() => {
                                        if (shippingPartnerSelect.length === 0) {
                                            setAll(true)
                                        }
                                    }}
                                />
                            }
                        </div>
                    </div>
                </div>
            </div>
            {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                <ButtonBase
                    label={t('cancel_filter') || ''}
                    size='xs'
                    onClick={() => { handleUnFilter() }}
                    template='ActionBase'
                />
                <ButtonBase
                    label={t("apply") || ""}
                    size='xs'
                    onClick={() => handleApplyFilter()}
                    template='ActionBlue'
                    iconLeft='complete'
                />
            </div>}
        </div>
    )

})
