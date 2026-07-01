import { INationShipping } from "core-model";
import { SetupShippingFeeContext, SetupShippingFeeContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectNation } from "web-container";

export const FilterSelectNation = observer(() => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" });
    const { filter, onRefresh } = useContext(SetupShippingFeeContext) as SetupShippingFeeContextType;
    const [showAll, setAll] = useState(true);
    const [nationSelect, setNationSelect] = useState<INationShipping[]>([])

    const onRemoveItem = (item) => {
        setNationSelect(data => data.filter(el => el.country_code != item.country_code))
    }
    const onSelectProvince = (item) => {
        setNationSelect([...nationSelect, item])
    }

    useEffect(() => {
        filter.nation_ids = [...nationSelect.map(el => el.country_code!)]
        onRefresh()
    }, [nationSelect])
    return (
        <div className='flex flex-col w-full justify-center px-3 border-y-[1px] border-gray-100 min-h-[40px]'>
            <div className='flex flex-row items-center space-x-2'>
                <div className="flex flex-row space-x-1 items-center">
                    <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('nation')}:</span>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    {showAll && nationSelect?.length == 0 &&
                        <button className="px-2 py-1 flex flex-row space-x-1 rounded-full bg-blue-50"
                            onClick={() => { setAll(false) }}
                        >
                            <span className="text-lmd text-blue-600">{t('all')}</span>
                            <IconBase icon="close-outline" size={"16px"} color={Colors.blue[600]} />
                        </button>}
                    {nationSelect.length > 0 && nationSelect?.map((item, index) =>
                        <div key={index} className=" min-w-[100px] py-1 px-2 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                            <span className="text-lmd flex-none text-blue-600">{item?.country_name}</span>
                            <div className="flex flex-col flex-none cursor-pointer" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} /></div>
                        </div>
                    )}
                    {(!showAll || nationSelect.length > 0) && <div className="">
                        <SelectNation
                            excludeIds={nationSelect?.map(x => Number(x.country_code)) || []}
                            onSelect={(item) => {
                                onSelectProvince(item)
                            }}
                            isFirstSearch={nationSelect?.length === 0}
                            onBlur={() => {
                                if (nationSelect?.length === 0) {
                                    setAll(true)
                                }
                            }}
                        />
                    </div>}
                </div>
            </div>
        </div >
    );
});
