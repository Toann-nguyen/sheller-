import { ProductWithIdsUseCase, useCreatePackingWarehousesContext } from 'core-modules';
import { PACKAGE_REFERENCE_TYPE, ProductComBoExtends } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
import { SelectPackingReqireWarehouseContainer } from './select-packing-requirement-warehouse';

export const PoppuseNewProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext();

    const onSelectItem = async (item) => {
        if (data.dataNewProduct?.find(x => x.id == item.id)) {
            data.dataNewProduct = data.dataNewProduct.filter(x => x.id != item.id)
        } else {
            const ids = item.items.map((x) => x.product_id);
            const uc = new ProductWithIdsUseCase();
            let resProduct = await uc.fetchInternal(ids);
            let products = item.items.map((obj) => {
                let p = new ProductComBoExtends();
                let resultP = resProduct.find(x => x.id == obj.product_id);
                Object.assign(p, resultP);
                p.qty_product = obj.request_qty;
                return p;
            })
            item.products = products;
            data.dataNewProduct = [...data.dataNewProduct || [], item]
        }
    }

    const onClear = () => {
        data.dataNewProduct = data.dataNewProduct.filter(x => x.type_temp == "other")
    }
    return (
        <div className='bg-gray-50 w-full space-y-1 py-2 flex flex-col px-3'>
            <div>
                <span className='font-medium'>{t('reference')}</span>
                <div>
                    <div className='flex flex-row space-x-1 items-center'>
                        <CheckBox label={t("reference_pack")!}
                            size='xs'
                            checked={data.reference_type?.includes(PACKAGE_REFERENCE_TYPE.COMBO)}
                            onChange={() => {
                                if (data.reference_type.includes(PACKAGE_REFERENCE_TYPE.COMBO)) {
                                    data.reference_type = data.reference_type.filter(x => x != PACKAGE_REFERENCE_TYPE.COMBO)
                                    onClear()
                                } else
                                    data.reference_type = [...data.reference_type, PACKAGE_REFERENCE_TYPE.COMBO]
                            }}
                            disabled={data.step !== 1}
                        />
                        {data.reference_type.includes(PACKAGE_REFERENCE_TYPE.COMBO) &&
                            <SelectPackingReqireWarehouseContainer label={t('reference')!}
                                ids={data.dataNewProduct?.map(x => x.id!)}
                                onSelect={onSelectItem}
                                disabled={data.step !== 1}
                                type='new_product'
                            />
                        }
                    </div>
                    <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                        {data.dataNewProduct?.filter(x => x.type_temp !== "other").map((item, index) =>
                            <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                <span className='text-blue-400'>- {item.code}</span>
                                {data.step === 1 &&
                                    <button
                                        onClick={() => data.dataNewProduct = data.dataNewProduct?.filter(x => x.id != item.id)}>
                                        <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />
                                    </button>
                                }
                            </div>
                        )}
                    </div>
                </div>
                <CheckBox label={t("other")!}
                    size='xs'
                    checked={data.reference_type.includes(PACKAGE_REFERENCE_TYPE.OTHER)}
                    onChange={() => {
                        if (data.reference_type.includes(PACKAGE_REFERENCE_TYPE.OTHER))
                            data.reference_type = data.reference_type.filter(x => x != PACKAGE_REFERENCE_TYPE.OTHER)
                        else
                            data.reference_type = [...data.reference_type, PACKAGE_REFERENCE_TYPE.OTHER]
                    }}
                    disabled={data.step !== 1}
                />
            </div>
        </div>
    )
})

