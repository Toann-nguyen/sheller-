import { AddressApplyFeePolicy } from "core-model";
import { useCreateSetupShippingFeeContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectNation } from "web-container";

export const SelectShippingNation = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "bills_of_lading" });
    const { data } = useCreateSetupShippingFeeContext()
    const [showDropDown, setShowDropDown] = useState(false);

    const onSelectNation = (item) => {
        let newNation = Object.assign(new AddressApplyFeePolicy(), item)
        data.nations = [newNation];
    }

    return <div className="flex flex-row space-x-[10px] w-full items-center">
        <div className="gap-2 flex flex-row w-full items-center">
            {!showDropDown && data?.nations?.length! >= 1 &&
                data?.nations?.map((item, index) =>
                    <div className="flex flex-row" key={index}>
                        <div className="px-2 w-[100px] h-[30px] py-1 space-x-1 flex justify-center items-center rounded-full bg-blue-50">
                            <span className="text-lmd text-blue-600">{item.country_name}</span>
                            <div className="cursor-pointer flex" onClick={() => setShowDropDown(true)}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} /></div>
                        </div>
                    </div>
                )
            }
            {showDropDown &&
                <div className="w-[402px]">
                    <SelectNation
                        // excludeIds={data?.nations?.map(x => Number(x.country_code)!) || []}
                        onSelect={(item) => {
                            onSelectNation(item)
                            setShowDropDown(false)
                        }}
                        isFirstSearch={true}
                        onBlur={() => { setShowDropDown(false) }}
                    />
                </div>
            }

        </div>
    </div >
})