import { useCreateProductContext } from "core-modules";
import { IProductClassify } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "web-components";
import { ItemClassifyProduct } from "../item-classify-product";


export const ClassifyProductContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateProductContext();

    const addClassifyItem = () => {
        let newItem = new IProductClassify();
        data!.classify = [...data?.classify!, newItem]
    }

    const removeItemName = (item) => {
        data.classify = data.classify?.filter(x => x !== item);
    }

    return (
        <div>
            {data?.classify && data?.classify?.map((itAtrr, i) =>
                <div key={i} className='flex flex-col space-y-[5px] items-start px-4 py-[10px]'>
                    <div className="w-full flex flex-col items-start space-y-2 py-[10px] bg-gray-50">
                        <div className="w-full flex flex-row flex-none space-x-[6px] items-start">
                            <div className="w-[150px] flex flex-none justify-end">
                                <span className="text-llg font-medium text-black">{t('classify_group')} {i + 1}:</span>
                            </div>
                            <div className="w-full flex flex-row justify-between items-start pr-[10px]">
                                <div className="w-[355px] flex flex-col">
                                    <InputEditing placeholder={t('classify_placeholder1') || ''}
                                        className='placeholder:text-medium placeholder:text-llg placeholder:text-gray-500'
                                        onChange={(value) => itAtrr.name = value}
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
                            <div className="w-[150px] flex flex-none justify-end">
                                <span className="text-md text-black">{t('product_classify_label')}:</span>
                            </div>
                            <div className="grid grid-cols-2 w-full">
                                {itAtrr.classifies?.map((itChild, ind) =>
                                    <ItemClassifyProduct key={ind} itChild={itChild} index={ind} itParent={itAtrr}
                                        hideRemove={itAtrr.classifies!.length - 1 === ind}
                                        onRemove={() => { itAtrr.classifies = itAtrr.classifies?.filter(x => x !== itChild) }}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {data?.classify && data?.classify.length > 0 && data?.classify?.length! < 2 &&
                <div className="w-full px-4">
                    <div className="w-full flex flex-row flex-none space-x-[6px] items-center mb-[10px] p-[10px] bg-gray-50">
                        <div className="w-[150px] flex flex-none justify-end">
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

            {(!data?.classify || data?.classify.length === 0) &&
                <div className="flex flex-col px-3 py-3 space-y-3">
                    <div className="flex flex-row items-center space-x-[6px]">
                        <div className="w-[150px] flex justify-end">
                            <span className="text-lmd text-black">{t('product_classify_label')}:</span>
                        </div>
                        <button className="flex flex-row items-center px-3 py-2 border border-dashed border-gray-200"
                            onClick={() => {
                                addClassifyItem()
                            }}
                        >
                            <IconBase icon="add-outline" size={16} color={Colors.blue[600]} />
                            <span className="font-medium text-lmd text-blue-600">{t('add_classify_group')}</span>
                        </button>
                    </div>
                </div>
            }
        </div>
    )
})

