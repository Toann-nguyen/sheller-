import { CodAndFeeReconciliationContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectContrller } from './filter-select-contrller';
import { FilterSelectEmployeeCreated } from './filter-select-employee-created';

interface Iprops {
    context?: any
}

export const FilterToolbar = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { filter, onRefresh, setFilter, isShowFilter, isSwitchMode, onChangeViewMode } = useContext(
        context
    ) as CodAndFeeReconciliationContextType;

    return (
        <div className='flex flex-col'>
            <div className='flex flex-col w-full h-auto px-3 py-2 border-t-[1px] border-gray-100 space-y-1.5'>
                <div className='flex flex-row justify-between items-center space-x-4'>
                    <div className='flex flex-row items-center space-x-2'>
                        <div className='flex flex-row space-x-1 items-center'>
                            <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('created_at')}:</span>
                        </div>
                        <div className="flex flex-row space-x-1 flex-1 items-center">
                            <FilterSelectEmployeeCreated />
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span>{t("reveal")}:</span>
                        <button onClick={() => {
                            onChangeViewMode("list")
                        }}>
                            {isSwitchMode === "list" ?
                                <IconBase icon="bills" size={28} color={Colors.blue[600]} />
                                :
                                <IconBase icon="bill-outline" size={28} color={Colors.gray[700]} />
                            }

                        </button>
                        <button onClick={() => {
                            onChangeViewMode("bill_of_lading")
                        }}>
                            {isSwitchMode === "bill_of_lading" ?
                                <IconBase icon="product" size={28} color={Colors.blue[600]} />
                                :
                                <IconBase icon="product-outline" size={28} color={Colors.gray[700]} />
                            }

                        </button>
                    </div>
                </div>
            </div>
            {(isShowFilter || filter?.controller?.length! > 0) &&
                <>
                    <div className='flex flex-row items-center space-x-2 px-3 py-2 border-t border-gray-100'>
                        <div className='flex flex-row space-x-1 items-center'>
                            <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('controller')}:</span>
                        </div>
                        <div className="flex flex-row space-x-1 flex-1 items-center">
                            <FilterSelectContrller />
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
