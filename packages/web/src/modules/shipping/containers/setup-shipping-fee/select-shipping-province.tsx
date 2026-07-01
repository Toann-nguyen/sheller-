import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { AddressApplyFeePolicy, IProvinceShipping } from "core-model";
import { useCreateSetupShippingFeeContext } from "core-modules";
import { ValidateSelectProvince } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectProvince } from "web-container";

const resolver = classValidatorResolver(ValidateSelectProvince)

export const SelectShippingProvince = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "setup_shipping_fee" });
    const { data } = useCreateSetupShippingFeeContext()
    const [showAll, setAll] = useState(true);

    const onRemoveItem = (item: AddressApplyFeePolicy) => {
        data.provinces = data?.provinces?.filter(x => x.province_gso_id !== item.province_gso_id);
        data.list_address = data.list_address.filter(el => el.province_gso_id != item.province_gso_id)
    }

    const onSelectProvince = (item: IProvinceShipping) => {
        let check = data?.provinces?.find(x => x.province_gso_id === item.gso_id);
        if (!check) {
            let newProvince = new AddressApplyFeePolicy()
            newProvince.province_gso_id = item.gso_id
            newProvince.province_name = item.name
            data.provinces = [...data.provinces || [], newProvince];
        }
    }

    useEffect(() => {
        if (data.provinces.length == 0) {
            data.isCheckRegion = false
        }
    }, [data.provinces])

    return (
        <div className="gap-1 flex flex-row w-full items-center flex-wrap">
            {data.provinces.length > 0 && data.provinces?.map((item, index) =>
                <div key={index} className=" h-[30px] min-w-[150px] py-1 px-5 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                    <span className="text-lmd flex-none text-blue-600">{item.province_name}</span>
                    <div className="flex flex-col flex-none" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} /></div>
                </div>
            )}
            <div className="">
                <SelectProvince
                    excludeIds={data.provinces?.map(x => Number(x.province_gso_id)) || []}
                    onSelect={(item) => {
                        onSelectProvince(item)
                    }}
                />
            </div>
        </div>
    )



})