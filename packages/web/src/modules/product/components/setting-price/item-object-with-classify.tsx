import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { SelectFileCase, UploadFileCase, useCreateProductSettingPriceContext } from "core-modules";
import { ImagesProductModel, ItemObjectSettingPrice, ObjectGroupSettingPrice, RangePriceSettingProduct } from "core-server";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { IconBase, ImageView } from "web-components";
import { DropdownCustomerObject } from "./dropdown-customer-object";
import { ItemSettingRangePrice } from "./item-setting-range-price";

interface IProps {
    item: ObjectGroupSettingPrice;
    index: number;
}

export const ItemObjectWithClassify = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const { data, addNewObjectGroup } = useCreateProductSettingPriceContext();
    const refInputPrice = useRef<any>();
    const refInputQuickPrice = useRef<any>();

    const addRangePrice = () => {
        let newItem = new RangePriceSettingProduct();
        item.range_price = [...item?.range_price, newItem]
    }

    const onUploadImage = async (obj: ItemObjectSettingPrice) => {
        const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        obj.image = new ImagesProductModel();
        obj.image!.image_link = URL.createObjectURL(files[0]);
        obj.image!.id_mapping = v4()
        let uc = new UploadFileCase(files[0], files[0].name);
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            obj.image!.id = resFile.id;
        })
    }

    const changPrice = (value, itUnit) => {
        itUnit.price = value;
        if (itUnit?.price && !currencyFormat(itUnit?.price)) {
            itUnit.price = 0;
            setTimeout(() => {
                refInputPrice.current?.clearInput();
            }, 200)
        } else {
            itUnit.price = currencyFormatToInt(value);
        }
    }

    const changQuickPrice = (value, itUnit) => {
        itUnit.quick_price = value;
        if (itUnit?.quick_price && !currencyFormat(itUnit?.quick_price)) {
            itUnit.quick_price = 0;
            setTimeout(() => {
                refInputQuickPrice.current?.clearInput();
            }, 200)
        } else {
            itUnit.quick_price = currencyFormatToInt(value);
        }
    }

    const onApplyQuickPrice = () => {
        item.items?.map(x => {
            x.items?.map(itCell => {
                itCell.sku = item?.quick_sku;
                itCell.barcode = item?.quick_barcode;
                itCell.units?.map(itUnit => {
                    let itIndex = item?.unit_quick_price?.find(x => x?.counting_unit?.id == itUnit?.unit?.id)
                    itUnit.price = itIndex?.quick_price
                })
            })
        })
    }

    console.log('item', item)

    return (
        <div className="w-full flex flex-col">
            <div className="flex flex-row justify-between items-center mb-3">
                <div className="flex flex-row space-x-4 items-center">
                    <span className="text-lmd text-gray-900">{t('enter_quick_price')}</span>
                    {item.unit_quick_price?.map(x =>
                        <div className="flex flex-row space-x-1">
                            <span className="text-md text-gray-500">{t('price')} {x?.counting_unit?.name}:</span>
                            <input className="focus:outline-none text-right h-5 border-b"
                                value={currencyFormat(x?.quick_price)}
                                onChange={(e) => changQuickPrice(e.target.value, x)}
                            />
                        </div>
                    )}
                    <div className="flex flex-row space-x-1">
                        <span className="text-md text-gray-500">{t('sku_2')}:</span>
                        <input className="focus:outline-none text-right h-5 border-b"
                            value={item?.quick_sku}
                            onChange={(e) => item.quick_sku = e.target.value}
                        />
                    </div>
                    <div className="flex flex-row space-x-1">
                        <span className="text-md text-gray-500">{t('barcode')}:</span>
                        <input className="focus:outline-none text-right h-5 border-b"
                            value={item?.quick_barcode}
                            onChange={(e) => item.quick_barcode = e.target.value}
                        />
                    </div>
                </div>
                <button className="flex px-2 py-1 justify-center items-center border border-blue-600"
                    onClick={onApplyQuickPrice}
                >
                    <span className="font-medium text-lxs text-blue-600">{t('apply_all')}</span>
                </button>
            </div>
            <div className='flex flex-row justify-between items-center p-3 bg-gray-50'>
                <div className="flex flex-row items-center space-x-2">
                    <span className='font-medim text-lmd text-black flex-none'>{t('apply_group')}:</span>
                    {index === 0 &&
                        <button className='flex justify-center items-center border border-green-500 px-[6px] py-[2px]'>
                            <span className='text-lmd text-green-500'>{t('default')}</span>
                        </button>
                    }
                    <div className="flex flex-row space-x-3 items-center">
                        {item?.object?.filter(x => x.id != 0).map(itName =>
                            <div className='relative flex items-center text-ellipsis flex-none justify-center border border-green-500 px-[6px] py-[2px] rounded-[2px]'>
                                <span className='text-lmd text-green-500'>{itName?.name}</span>
                                <button className="absolute w-4 h-4 border border-gray-700 rounded-full z-10 -top-2 -right-2 flex justify-center items-center"
                                    onClick={() => item.object = item?.object?.filter(x => x !== itName)}
                                >
                                    <IconBase icon="close-outline" size={'10px'} />
                                </button>
                            </div>
                        )}
                        <DropdownCustomerObject
                            onSelect={(value) => item.object = [...item?.object!, value]}
                            excludeIds={data?.objects_with_classify?.map(x => x.object?.map(obj => obj?.id)).flat()}
                        />
                        {item?.error_object && <span className=' font-normal text-lsm text-red-300 flex-none'>{t(item?.error_object)}</span>}
                    </div>

                </div>

                {index > 0 &&
                    <button className='flex flex-row items-center space-x-1'
                        onClick={() => data.objects_with_classify = data?.objects_with_classify?.filter(x => x !== item)}
                    >
                        <IconBase icon='close-outline' size={16} />
                    </button>
                }
            </div>

            <div className="flex flex-row mb-3">
                <div className="flex-none flex flex-col">
                    <div className="h-[72px] flex flex-row border border-r-[0px] border-gray-100">
                        {data.classify?.map(x =>
                            <div className="w-[150px] h-full flex flex-none justify-center items-center border-r border-gray-100">
                                <span className="text-lmd font-medium text-gray-900">{x?.name}</span>
                            </div>
                        )}
                    </div>
                    {item.items?.map((itObj, ind) =>
                        <div className="flex flex-row" key={ind}>
                            <div className="flex flex-row border-l border-b">
                                <div className="w-[150px] min-h-[100px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                    <span className="text-lmd font-medium text-gray-900">{itObj?.classify1?.value}</span>

                                    <button className="w-[60px] h-[60px] mt-[10px] rounded bg-gray-50 flex flex-col items-center justify-center"
                                        onClick={() => onUploadImage(itObj)}
                                    >
                                        {itObj?.image ?
                                            <ImageView id={itObj?.image?.id} src={itObj?.image?.image_link} className="object-contain w-[60px] h-[60px] rounded-lg" />
                                            :
                                            <>
                                                <IconBase icon="upload-outline" size={'14px'} />
                                                <span className="text-lsm text-blue-400">{t('choose_img')}</span>
                                            </>
                                        }
                                    </button>
                                </div>
                                {(data?.classify && data.classify?.length > 1) &&
                                    <div className="w-[150px] flex flex-col border-r">
                                        {itObj.items?.map((itSetting, indIt) =>
                                            <div key={indIt} className={classNames("h-[100px] flex flex-none justify-center items-center border-gray-100",
                                                { ' border-t': indIt !== 0 }
                                            )}>
                                                <span className="text-lmd font-medium text-gray-900">{itSetting?.classify2?.value}</span>
                                            </div>
                                        )}
                                    </div>
                                }
                            </div>
                        </div>
                    )}
                </div>
                <div className="flex flex-col border border-l-[0px] border-gray-100 overflow-x-auto">
                    <div className="h-[70px] flex flex-row">
                        <div className="h-full flex flex-col">
                            <div className="h-full flex justify-center items-center border-b border-r border-gray-100 py-1">
                                <span className="font-medium text-lmd text-gray-900">{t('price')} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="h-full flex flex-row">
                                {data.units?.map((unit, index) =>
                                    <div key={index} className="w-[150px] flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                        <span className="text-md">{unit.counting_unit?.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="w-[160px] flex-none flex justify-center items-center border-r border-gray-100 py-1">
                            <span className="text-lmd font-medium text-gray-900">{t('sku_2')}</span>
                        </div>
                        <div className="w-[160px] flex-none flex justify-center items-center">
                            <span className="text-lmd font-medium text-gray-900">{t('barcode')}</span>
                        </div>
                    </div>
                    {item.items?.map((itObj, ind) =>
                        <div key={ind} className="flex flex-col">
                            {itObj.items?.map((itSetting, indIt) =>
                                <div key={indIt} className="h-[100px] flex flex-row border-t border-gray-100">
                                    {itSetting?.units?.map((unit, j) =>
                                        <div key={j} className="w-[150px] px-5 flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                            <input className="w-full focus:outline-none text-right h-5 border-b"
                                                value={currencyFormat(unit?.price)}
                                                onChange={(e) => changPrice(e.target.value, unit)}
                                            />
                                            {unit?.error_price && <span className=' font-normal text-lsm text-red-300'>{t(unit?.error_price)}</span>}
                                        </div>
                                    )}
                                    <div className="w-[160px] px-5 flex flex-col flex-none justify-center items-center border-r border-gray-100">
                                        <input className="w-full focus:outline-none text-right h-5 border-b"
                                            value={itSetting?.sku}
                                            maxLength={15}
                                            placeholder={t('sku_2') || ''}
                                            onChange={(e) => itSetting.sku = e.target.value}
                                        />
                                        {itSetting?.error_sku && <span className=' font-normal text-lsm text-red-300'>{t(itSetting?.error_sku)}</span>}
                                    </div>
                                    <div className="w-[160px] px-5 flex flex-col flex-none justify-center items-center border-gray-100">
                                        <input className="w-full focus:outline-none text-right h-5 border-b"
                                            value={itSetting?.barcode}
                                            maxLength={15}
                                            placeholder={t('enter_barcode') || ''}
                                            onChange={(e) => itSetting.barcode = e.target.value}
                                        />
                                        {itSetting?.error_barcode && <span className=' font-normal text-lsm text-red-300'>{t(itSetting?.error_barcode)}</span>}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <span className="font-medium text-lmd text-gray-900">{t('buy_many')}</span>

            <ItemSettingRangePrice
                items={item?.range_price}
                removeItem={(value) => item.range_price = item?.range_price?.filter(x => x !== value)}
            />

            {((data?.units && data.units?.length > 1) && (data?.units && item.range_price.length < data.units?.length)) &&
                <button className='flex flex-row items-center space-x-1 mb-3' onClick={addRangePrice}>
                    <IconBase icon='add-outline' size={16} color={Colors.blue[400]} />
                    <span className='text-lmd text-blue-400'>{t('add_range_price')}</span>
                </button>
            }
        </div>
    );
})