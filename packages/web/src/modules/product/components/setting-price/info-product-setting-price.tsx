import { useCreateProductSettingPriceContext } from "core-modules";
import { ATTRIBUTE_TYPE } from "core-server";
import { HtmlEditor } from "devextreme-react";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

export const InfoProductSettingPrice = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data, addNewObjectGroup } = useCreateProductSettingPriceContext();
    return (
        <div className='w-full p-3 mb-3 flex flex-row items-start space-x-[20px]'>
            <div className="w-[280px] h-[280px] flex flex-none">
                {data.detailProduct?.image_ids && data.detailProduct?.image_ids.length > 0 ?
                    <ImageView id={data.detailProduct?.image_ids[0]} className='object-contain h-[280px] w-[280px]' />
                    :
                    <img src={data.detailProduct?.logo} className='object-contain h-[280px] w-[280px]' />
                }
            </div>
            <div className="w-full flex flex-col space-y-[20px]">
                <div className='flex flex-col'>
                    <span className='text-llg font-medium text-black'>{data.detailProduct?.name}</span>
                    <span className='text-lmd'>{t('sku')}: {data.detailProduct?.sku}</span>
                    <span className='text-lmd'>{t('barcode')}: {data.detailProduct?.barcode}</span>
                </div>
                <div className='flex flex-col space-y-3'>
                    <div className="w-full px-3 py-2 bg-gray-50">
                        <span className='text-lg text-gray-900 uppercase'>{t('infor_detail')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-4">
                        <span className="">{t('category')}:</span>
                        <div className="flex flex-row items-center space-x-2">
                            {data.detailProduct?.categories?.map((item, index) =>
                                <div key={index} className="space-x-2">
                                    <span className="text-blue-400">{item.name}</span>
                                    {data.detailProduct!.categories!.length - 1 !== index &&
                                        <span>{">"}</span>
                                    }
                                </div>
                            )}
                        </div>
                    </div>


                    {data?.detailProduct?.attributes?.map((x, index) =>
                        <div key={index}>
                            {x.value &&
                                <div className="flex flex-row items-center">
                                    <span className="w-60">{x.name}:</span>
                                    {(x.type === ATTRIBUTE_TYPE.TYPE_SELECT || x.type === ATTRIBUTE_TYPE.TYPE_MULTI_SELECT) ?
                                        <span className='text-lmd'>{x.options.filter(y => x.value.includes(y.id)).map(x => x.name).join(", ")}</span>
                                        :
                                        <span className='text-lmd'>{String(x.value)}</span>
                                    }

                                </div>
                            }
                        </div>
                    )}
                </div>
                <div className='flex flex-col space-y-3'>
                    <div className="w-full px-3 py-2 bg-gray-50">
                        <span className='text-lg text-gray-900 uppercase'>{t('description')}</span>
                    </div>
                    <HtmlEditor value={data.detailProduct?.description} readOnly={true}
                        disabled
                    />
                    {/* <span className='text-lmd'>{data.detailProduct?.description}</span> */}
                </div>
            </div>
        </div >
    );
})