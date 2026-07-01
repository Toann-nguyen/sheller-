import { INVENTORY_EXPORT_STATUS, REFERENCE_TYPE } from 'core-model';
import { useDetailExportContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { SelectWarehouseV2Container } from 'src/based/containers/select-warehouse-2';
import { SelectBillTransitionWarehouseContainer } from 'src/modules/warehouse/components/export-warehouse/create-items/selection/select-bill-transition-warehouse';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
import { SelectCreatorOrderWarehouseContainer } from 'web-container';
interface Iprops {
}

export const DetailTransitionOption = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()
    
    return (
        <div className='bg-gray-50 w-full space-y-1 py-2 flex flex-col px-3'>
             <SelectWarehouseV2Container
                label={t('target_warehouse') || ''}
                placeholder={t('enter_search_warehouse') || ''}
                excludeIds={detail.warehouse.id}
                value={detail.warehouse_import}
                disabled={detail?.step !== 1}
                child={
                    <div className='flex flex-row space-x-2'>
                        <span className='flex-none text-right'>{t('user_import')}:</span>
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            placeholder={t('enter_search_staff') || ''}
                            // item={data.user_import}
                            id={detail.user_import?.id}
                            disabled={detail?.step !== 1}
                            warehouse_id={detail.warehouse_import?.id}
                        />
                    </div>
                }
            />
            <div>
                <span className='font-medium'>{t('reference')}</span>
                <div>
                    <div className='flex flex-row space-x-1 items-center'>
                        <CheckBox label={t("reference_trasition")!}
                            size='xs'
                            disabled
                            checked={detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST)}

                        />
                        {detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST) &&
                            <SelectBillTransitionWarehouseContainer label={t('select_refrence_trasition')!}
                                ids={detail.data_transfer?.map(x => x.id!)}
                                from_warehouse_id={detail.warehouse?.id}
                                to_warehouse_id={detail.warehouse_import?.id}
                                disabled
                            />
                        }
                    </div>
                    <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                        {detail.data_transfer?.filter(x => x.type_temp !== "other").map((item, index) =>
                            <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                <span className='text-blue-400'>- {item.code}</span>
                                <button onClick={() => detail.data_transfer = detail.data_transfer?.filter(x => x.id != item.id)}>
                                    {detail?.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <CheckBox label={t("other")!}
                    size='xs'
                    disabled
                    checked={detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_OTHER)}
                />
            </div>
        </div>
    )
})

