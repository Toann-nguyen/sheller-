

import { ShippingPartnerModel } from "core-model";
import { ShippingPartnerContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "web-components";
import { ItemSelectShippingPartner } from "./item-select-shipping-partner";
interface Iprops {
    context: any
    onSelectShipVendor?: (ship: ShippingPartnerModel) => void
}

export const ListShippingPartnerItem = observer(({ context, onSelectShipVendor }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { indexPage, pageSize, total, onNext, onPrev, data, dataSelect } = useContext(
        context
    ) as ShippingPartnerContextType
    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    useEffect(() => {
        if (onSelectShipVendor) {
            onSelectShipVendor(dataSelect[0])
        }
    }, [dataSelect, onSelectShipVendor])

    return (
        <div className="flex flex-col flex-1">
            <div className='w-full h-[40px] flex-none px-3 flex justify-end items-center bg-gray-50 border-b border-gray-100'>
                <div className='flex flex-row items-center'>
                    <span className='text-xs mr-2 text-gray-800'>
                        {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {t("shipping_partner")}
                    </span>
                    <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                        disabled={indexPage === 1}
                    />
                    <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                        disabled={pageSize * indexPage >= total}
                    />
                </div>

            </div>
            <div className="overflow-y-auto h-[282px] flex flex-col">
                {data.map((item, index) =>
                    <ItemSelectShippingPartner key={index} item={item} context={context} />
                )}
            </div>
        </div>
    )
})