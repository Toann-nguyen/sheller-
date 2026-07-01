import { useCreateProductSettingPriceContext, useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Toast } from "web-components";
import { GroupSettingPriceProductDetail } from "../../components/product-detail/group-setting-price-product-detail";


interface IProps {
    context: any;

}

export const TabProductDetailPrice = observer(({ context }: IProps) => {
    const [t] = useTranslation('product', { keyPrefix: 'detail' });
    const { data, clearData, initDataUpdate, onValidateItem, onCreateSettingPrice, addNewObjectGroup } = useCreateProductSettingPriceContext();
    const { dataDetail } = useProductDetailContext();

    useMemo(async () => {
        if (!dataDetail) return;
        await initDataUpdate(dataDetail);

    }, [dataDetail])

    const onSubmit = async () => {
        if (!onValidateItem()) return;

        let res = await onCreateSettingPrice();

        if (res.status) {
            Toast(t('create_success'), 'success');
            clearData();
        } else {
            Toast(res.message, 'error');
        }
    }

    return (
        <>
            {/* <div className="m-3 border border-gray-100 rounded-[1px] ">
                <div className="p-2.5 flex justify-between">
                    <div className="flex flex-col gap-2 item-center">
                        <div className="text-llg font-medium">
                            {t('set_up_sku_and_bar_code')}
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2">
                                <input className="cursor-pointer" type="checkbox" />
                                <span>{t('there_are_sku_according_to_the_classification_of_each_product')}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <input className="cursor-pointer" type="checkbox" />
                                <span>{t('there_are_barcodes_according_to_the_classification_of_each_product')}</span>
                            </div>
                        </div>

                    </div>
                    <div className="flex flex-col gap-2.5 justify-between text-gray-900 w-[62.62%]">



                        <div className="text-gray-700 min-w-[660px] ">
                            {dataDetail && <GroupClassifyProductDetail />}
                        </div>
                    </div>
                </div>

            </div> */}
            {dataDetail &&
                <div className='w-full'>

                    {/* <ClassifySettingPriceProductDetail /> */}
                    <GroupSettingPriceProductDetail />
                </div>
            }
            
            {/* <TablePriceForObjectProductDetail /> */}
        </>

    )
}
)

