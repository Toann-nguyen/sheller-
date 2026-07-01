import { ShippingProcessContextType } from "core-modules";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { FilterSelectShippingPartner } from "./filter-select-shipping-partner";
import { FilterSelectWarehouseHandle } from "./filter-select-warehouse-handle";

interface Iprops {
    context: any
}

export const FilterTollForItemWaitingPick = observer(({ context }: Iprops) => {
    const { isSwitchPackageViewMode, onChangePackageViewMode, isShowFilter, filter, onRefresh } = useContext(context) as ShippingProcessContextType
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    const onUnsortFilter = () => {
        filter.shipping_partner = []
        filter.ship_vendor_code = undefined
        filter.warehouse_id = undefined
        filter.warehouse = []
    }
    const onActiveFilter = () => {
        onRefresh()
    }

    return (
        <div className="flex flex-col w-full">
            <div className='flex flex-row w-full justify-between items-center flex-none h-auto px-3 border-y-[1px] border-gray-100 py-[10px]'>
                <div className='flex flex-row items-center'>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('shipping_branch')}:</span>
                    <div className="flex flex-row flex-1 space-x-1 items-center">
                        <FilterSelectShippingPartner />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span>{t("reveal")}:</span>
                    <button onClick={() => {
                        runInAction(() => {
                            onChangePackageViewMode(true)
                        })
                    }}>
                        {isSwitchPackageViewMode === true ?
                            <IconBase icon="bills" size={28} color={Colors.blue[600]} />
                            :
                            <IconBase icon="bill-outline" size={28} color={Colors.gray[700]} />
                        }

                    </button>
                    <button onClick={() => {
                        runInAction(() => {
                            onChangePackageViewMode(false)
                        })
                    }}>
                        {isSwitchPackageViewMode === false ?
                            <IconBase icon="product" size={28} color={Colors.blue[600]} />
                            :
                            <IconBase icon="product-outline" size={28} color={Colors.gray[700]} />
                        }

                    </button>
                </div>
            </div>
            {isShowFilter &&
                <>
                    <div className='flex flex-row items-center px-3 py-2'>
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
                            onClick={() => {
                                onUnsortFilter()
                            }}
                            template='ActionBase'
                        />
                        <ButtonBase
                            label={t("apply") || ""}
                            size='xs'
                            onClick={() => {
                                onActiveFilter()
                            }}
                            template='ActionBlue'
                            iconLeft='complete'
                        />
                    </div>
                </>
            }
        </div>
    )
})


