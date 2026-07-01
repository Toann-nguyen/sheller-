import { IProvinceShipping } from 'core-model';
import { ShippingQuotesContext, ShippingQuotesContextType } from "core-modules";
import { observer } from 'mobx-react';
import { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { SelectProvince } from 'web-container';
import { FilterSelectWarehouseHandle } from './filter/filter-select-warehouse-handle';

export const FilterForItemReady = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { filter, isShowFilter, onRefresh } = useContext(ShippingQuotesContext) as ShippingQuotesContextType
    const [showAll, setAll] = useState(true);
    const [provinceSelect, setProvinceSelect] = useState<IProvinceShipping[]>([])

    const onRemoveItem = (item) => {
        setProvinceSelect(data => data.filter(el => el.gso_id != item.gso_id))
    }
    const onSelectProvince = (item) => {
        setProvinceSelect([...provinceSelect, item])
    }

    useEffect(() => {
        filter.province_gso_id = [...provinceSelect.map(el => el.gso_id!)]
        onRefresh()
    }, [provinceSelect])

    return (
        <div className='flex flex-col'>
            <div className='flex flex-col w-full justify-start h-auto px-3 space-y-1.5 border-t border-gray-100 py-2'>
                <div className='flex flex-row items-center'>
                    <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('ship_to')}:</span>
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
                            <div key={index} className=" h-[30px] min-w-[150px] py-1 px-5 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                                <span className="text-lmd flex-none text-blue-600">{item?.name}</span>
                                <div className="flex flex-col flex-none" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} /></div>
                            </div>
                        )}
                        {(!showAll || provinceSelect.length > 0) && <div className="">
                            <SelectProvince
                                excludeIds={provinceSelect?.map(x => Number(x.gso_id)) || []}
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
            {isShowFilter &&
                <>
                    <div className='flex flex-row items-center border-t border-gray-100 px-3 py-2'>
                        <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('warehouse')}:</span>
                        <div className="flex flex-row space-x-1 items-center">
                            <FilterSelectWarehouseHandle />
                        </div>
                    </div>
                    <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                        <ButtonBase
                            label={t('cancel_filter') || ''}
                            size='xs'
                            onClick={() => { }}
                            template='ActionBase'
                        />
                        <ButtonBase
                            label={t("apply") || ""}
                            size='xs'
                            onClick={() => { }}
                            template='ActionBlue'
                            iconLeft='complete'
                        />
                    </div>
                </>
            }
        </div>
    );
});
