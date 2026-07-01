
import { mdiCircleSmall } from "@mdi/js";
import { Icon as IconMdi } from "@mdi/react";
import { AddressApplyFeePolicy } from "core-model";
import { useCreateSetupShippingFeeContext } from "core-modules";
import { CategoryInfo } from 'core-server';
import { observer, useLocalObservable } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SwiperStyleWapper } from 'web-components';
import { ItemListRegion } from './item-list-region';
interface IProps {

}
export const ListSelectRegion = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" })
    const [category, setCategory] = useState<CategoryInfo>()
    const { data: dataAddress } = useCreateSetupShippingFeeContext()

    let dataMenuStore = useLocalObservable(() => ({
        data: [
            {
                ... new AddressApplyFeePolicy(),
                type: "nation"
            }
        ] as AddressApplyFeePolicy[],
        setData(data: AddressApplyFeePolicy[]) {
            this.data = data
        }
    }))

    return (
        <div className='w-full h-full flex flex-col relative'>
            <div className="flex flex-row w-full">
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2">
                    <span className="font-medium text-lmd">{t("nation")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2">
                    <span className="font-medium text-lmd">{t("province")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2">
                    <span className="font-medium text-lmd">{t("district")}</span>
                </div>
                <div className="flex flex-1 flex-row justify-between items-center px-3 py-2">
                    <span className="font-medium text-lmd">{t("commune")}</span>
                </div>
            </div>
            <SwiperStyleWapper
                className='w-full bg-white'
                slidesPerView={4}
                navigation={true}
                allowSlideNext
                data={dataMenuStore.data}
                renderItem={(item, index) => (
                    <ItemListRegion
                        key={index}
                        dataMenuStore={dataMenuStore}
                        itemMenu={item}
                    />
                )}
            />
            <div className="flex flex-col w-full h-[300px]  space-y-2 mt-2">
                <span className="text-lmd flex-none font-medium">{t("region_apply")}:</span>
                <div className="h-full w-full  overflow-y-auto">
                    {dataAddress.list_address?.map((address, index) => (
                        <div key={index} className="flex flex-row items-center space-x-3">
                            <IconMdi path={mdiCircleSmall} size={1} />
                            <div>
                                <span className="text-lmd">{address.country_name}</span>
                                {address.province_name && <span className="text-lmd"> / {address.province_name}</span>}
                                {address.district_name && <span className="text-lmd"> / {address.district_name}</span>}
                                {address.ward_name && <span className="text-lmd"> / {address.ward_name}</span>}
                            </div>
                            <span>{" - "}</span>
                            <div>
                                <span className="text-lmd">{address.country_code}</span>
                                {address.province_gso_id && <span className="text-lmd"> / {address.province_gso_id}</span>}
                                {address.district_gso_id && <span className="text-lmd"> / {address.district_gso_id}</span>}
                                {address.ward_gso_id && <span className="text-lmd"> / {address.ward_gso_id}</span>}
                            </div>
                        </div>
                    ))}
                    {dataAddress.erorSelectRegion && <span className=' font-normal text-lsm text-red-300'>{t(dataAddress.erorSelectRegion)}</span>}
                </div>
            </div>
        </div>
    )
})
