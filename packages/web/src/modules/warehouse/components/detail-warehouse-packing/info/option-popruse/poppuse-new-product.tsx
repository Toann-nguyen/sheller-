import { useDetailPackingWarehousesContext } from 'core-modules';
import { PACKAGE_REFERENCE_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
import { SelectPackingReqireWarehouseContainer } from '../../../warehouse-packing/create-warehouse-packing/popuse/select-packing-requirement-warehouse';

export const DetailPoppuseNewProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { detail } = useDetailPackingWarehousesContext();
    
    return (
        <div className='bg-gray-50 w-full space-y-1 py-2 flex flex-col px-3'>
            <div>
                <span className='font-medium'>{t('reference')}</span>
                <div>
                    <div className='flex flex-row space-x-1 items-center'>
                        <CheckBox label={t("reference_pack")!}
                            size='xs'
                            checked={detail.reference_type?.includes(PACKAGE_REFERENCE_TYPE.COMBO)}
                            disabled
                        />
                        {detail.reference_type.includes(PACKAGE_REFERENCE_TYPE.COMBO) &&
                            <SelectPackingReqireWarehouseContainer label={t('reference')!}
                                ids={detail.dataNewProduct?.map(x => x.id!)}
                                disabled
                                type='new_product'
                            />
                        }
                    </div>
                    <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                        {detail.dataNewProduct?.filter(x => x.type_temp !== "other").map((item, index) =>
                            <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                <span className='text-blue-400'>- {item.code}</span>
                                {detail.step === 1 &&
                                    <button
                                        onClick={() => detail.dataNewProduct = detail.dataNewProduct?.filter(x => x.id != item.id)}>
                                        <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                                    </button>
                                }
                            </div>
                        )}
                    </div>
                </div>
                <CheckBox label={t("other")!}
                    size='xs'
                    checked={detail.reference_type.includes(PACKAGE_REFERENCE_TYPE.OTHER)}
                    disabled
                />
            </div>
        </div>
    )
})

