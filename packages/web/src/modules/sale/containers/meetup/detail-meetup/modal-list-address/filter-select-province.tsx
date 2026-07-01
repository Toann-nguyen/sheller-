import { IProvinceShipping } from 'core-model';
import { ListAddressMeetupContext, ListAddressMeetupContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectProvince } from 'web-container';


export const FilterSelectProvinceAddress = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ListAddressMeetupContext) as ListAddressMeetupContextType;

    const [showAll, setAll] = useState(true);

    const [provinceSelect, setProvinceSelect] = useState<IProvinceShipping[]>([])

    const onRemoveItem = (item) => {
        setProvinceSelect(data => data.filter(el => el.id != item.id))
    }
    const onSelectProvince = (item) => {
        setProvinceSelect([...provinceSelect, item])
    }

    useEffect(() => {
        filter.province_gso_id = [...provinceSelect.map(el => +el.id!)]
        onRefresh()
    }, [provinceSelect])

    return (
        <div className='flex flex-col w-full justify-start h-auto px-2 space-y-1.5 border-t-[1px] border-gray-100 py-2'>
            <div className='flex flex-row items-center'>
                {showAll && provinceSelect?.length == 0 &&
                    <button className="px-3 py-2 relative flex flex-row rounded-full bg-blue-50"
                        onClick={() => { setAll(false) }}
                    >
                        <span className="text-lmd text-blue-600">{t('any')}</span>
                        <div className=" w-4 flex items-center justify-center h-4 rounded-full">
                            <IconBase icon="close-outline" size={"16px"} color={Colors.blue[600]} />
                        </div>
                    </button>}
                <div className="flex flex-row items-center space-x-2">
                    {provinceSelect.length > 0 && provinceSelect?.map((item, index) =>
                        <div key={index} className=" h-[30px] py-1 px-3 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                            <span className="text-lmd flex-none text-blue-600">{item?.name}</span>
                            <div className="flex flex-col flex-none" onClick={() => { onRemoveItem(item) }}>
                                <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} />
                            </div>
                        </div>
                    )}
                    {(!showAll || provinceSelect.length > 0) && <div className="">
                        <SelectProvince
                            excludeIds={provinceSelect?.map(x => Number(x.id)) || []}
                            onSelect={(item) => {
                                onSelectProvince(item)
                            }}
                            isFirstSearch={provinceSelect?.length === 0}
                            onBlur={() => {
                                if (provinceSelect?.length === 0) {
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
