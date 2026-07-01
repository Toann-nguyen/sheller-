import classNames from "classnames";
import { useProductDetailContext } from "core-modules";
import { IProductClassify } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CollapseExtend, IconBase, InputEditing, Toast } from "web-components";
import { BarUpdateProductDetail } from "../../components/bar-update";
import { ItemClassifyProduct } from "../../components/item-classify-product";


export const ListClassificationProductDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    const { dataDetail, onUpdateProduct, onValidateProductItem, getDataDetail, stateEditProductDetail, setStateEditProductDetail, onCloseStateEdit } = useProductDetailContext()
    const onSubmited = async () => {
        console.log('onSubmited')
        showLoading()
        const validate = await onValidateProductItem()
        if (validate) {
            const res = await onUpdateProduct()
            if (res.status) {
                Toast(res.message, 'success')
                setStateEditProductDetail({ key: '', value: 'default' })
            } else {
                Toast(res.message, 'error')
            }
            await getDataDetail()
        } else {
            Toast(t('please_fill_in_the_required_fields'), 'error')
        }
        hideLoading()

    }
    const addClassifyItem = () => {
        let newItem = new IProductClassify();
        dataDetail!.classify = [...dataDetail?.classify!, newItem]
    }

    const removeItemName = (item) => {
        dataDetail.classify = dataDetail.classify?.filter(x => x !== item);
    }

    const isEdit = stateEditProductDetail.key === 'classify' && stateEditProductDetail.value === 'edit'
    const isDefault = stateEditProductDetail.value === 'default'

    return (
        <div>
            <div className="mx-3 border border-gray-100 rounded-[1px]">
                <div className="flex items-center justify-between">
                    <div className="text-llg font-medium p-3">{t('classification_product')}</div>
                    {(stateEditProductDetail.value === 'default') && <ButtonBase
                        label={t('edit')!}
                        className="text-blue-400 text-lmd"
                        size="small"
                        template="ActionBgNone"
                        onClick={() => setStateEditProductDetail({ key: 'classify', value: 'edit' })}
                    />}
                </div>
                {isDefault && dataDetail?.classify?.map((item, index) => {
                    return (
                        <div key={index} className="p-3 mx-3 mb-3 flex flex-col gap-2 border border-gray-100 text-gray-900">
                            <div className="flex items-center gap-2 text-llg font-medium">
                                <span className="min-w-[130px] text-right">{t('classify_group')} {index + 1}:</span>
                                <span>{item.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="min-w-[130px] text-right">{t('product_classify_label')}: </span>
                                {item.classifies?.map((it, i) => (
                                    <span key={it.value}
                                        className={classNames("px-3 py-0.5 border border-gray-100 mr-1",
                                            { hidden: i + 1 === item.classifies?.length }
                                        )}
                                    >
                                        {it.value}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )
                })}
                {(isEdit && dataDetail?.classify) && dataDetail?.classify?.map((itAtrr, i) =>
                    <div key={i} className='flex flex-col space-y-[5px] items-start px-3 pb-3'>
                        <div className="w-full flex flex-col items-start space-y-2 py-3 bg-gray-50">
                            <div className="w-full flex flex-row flex-none space-x-[6px] items-start">
                                <div className="min-w-[140px] flex flex-none justify-end">
                                    <span className="text-llg font-medium text-black">{t('classify_group')} {i + 1}:</span>
                                </div>
                                <div className="w-full flex flex-row justify-between items-start pr-[10px]">
                                    <div className="w-[355px] flex flex-col">
                                        <InputEditing placeholder={t('classify_placeholder1') || ''}
                                            className='placeholder:text-medium placeholder:text-llg text-llg font-medium text-gray-900 placeholder:text-gray-500 '
                                            onChange={(value) => {
                                                itAtrr.name = value
                                            }}
                                            value={itAtrr?.name}
                                        />
                                        {itAtrr?.error_name && <span className=' font-normal text-lsm text-red-300'>{t(itAtrr?.error_name)}</span>}
                                    </div>
                                    <button onClick={() => removeItemName(itAtrr)}>
                                        <IconBase icon="close-outline" size={'14px'} color={Colors.gray[500]} />
                                    </button>
                                </div>
                            </div>
                            <div className="w-full flex flex-row space-x-[6px] items-start">
                                <div className="min-w-[140px] flex flex-none justify-end">
                                    <span className="text-md text-black">{t('product_classify_label')}:</span>
                                </div>
                                <div className="grid grid-cols-2 w-full">
                                    {itAtrr.classifies?.map((itChild, ind) =>
                                        <ItemClassifyProduct key={ind} itChild={itChild} index={ind} itParent={itAtrr}
                                            hideRemove={itAtrr.classifies!.length - 1 === ind}
                                            onRemove={() => { itAtrr.classifies = itAtrr.classifies?.filter(x => x !== itChild) }}
                                            openButtonUpdate={() => setStateEditProductDetail({ key: 'classify', value: 'edit' })}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {(isEdit && dataDetail?.classify) && dataDetail?.classify.length > 0 && dataDetail?.classify?.length! < 2 &&
                    <div className="w-full px-3">
                        <div className="w-full flex flex-row flex-none space-x-[6px] items-center mb-[10px] p-[10px] bg-gray-50">
                            <div className="w-[130px] flex flex-none justify-end">
                                <span className="text-llg font-medium text-black">{t('classify_group')} 2:</span>
                            </div>
                            <button className="flex flex-row items-center px-3 py-2 border border-dashed border-gray-200"
                                onClick={addClassifyItem}
                            >
                                <IconBase icon="add-outline" size={16} color={Colors.blue[600]} />
                                <span className="font-medium text-lmd text-blue-600">{t('add_classify_group')}</span>
                            </button>
                        </div>
                    </div>
                }

                {(isDefault && (!dataDetail?.classify || dataDetail?.classify.length === 0)) &&
                    <div className="h-20 flex items-center justify-center px-3 py-3 space-y-3">
                        {t('no_information')}
                    </div>
                }
                {(isEdit && (!dataDetail?.classify || dataDetail?.classify.length === 0)) &&
                    <div className="w-full flex flex-row flex-none space-x-[6px] items-center mb-[10px] p-[10px] bg-gray-50">
                        <div className="w-[140px] flex flex-none justify-end">
                            <span className="text-llg font-medium text-black">{t('classify_group')} 1:</span>
                        </div>
                        <button className="flex flex-row items-center px-3 py-2 border border-dashed border-gray-200"
                            onClick={addClassifyItem}
                        >
                            <IconBase icon="add-outline" size={16} color={Colors.blue[600]} />
                            <span className="font-medium text-lmd text-blue-600">{t('add_classify_group')}</span>
                        </button>
                    </div>
                }

                <CollapseExtend isOpen={!!(stateEditProductDetail.key === 'classify' && stateEditProductDetail.value === 'edit')}>
                    <BarUpdateProductDetail
                        onSubmited={onSubmited}
                        closeButton={() => onCloseStateEdit()}
                    />
                </CollapseExtend>
            </div>

        </div>
    )
})

