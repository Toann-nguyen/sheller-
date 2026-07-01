import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateProductSettingPriceContext } from "core-modules";
import { ObjectGroupSettingPrice } from "core-server";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { DropdownCustomerObject } from "../setting-price/dropdown-customer-object";


interface IProps {
    item: ObjectGroupSettingPrice;
    index: number;
}

export const ItemObjectSettingPriceProductDetail = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    const { data, addNewObjectGroup, clearData, onValidateItem, onCreateSettingPrice } = useCreateProductSettingPriceContext();
    const refInputPrice = useRef<any>();
    const refInputQuickPrice = useRef<any>();
    const [errText, setErrText] = useState('');
    function checkErrors(data) {
        data.forEach(dt => {
            dt.items.forEach(item => {
                item.items.forEach(product => {
                    let hasSkuError = !!product.error_sku;
                    let hasBarcodeError = !!product.error_barcode;
                    let hasPriceError = product.units.some(unit => unit.price === 0 && unit.error_price === "err_enter_price");

                    if (hasSkuError && hasBarcodeError && hasPriceError) {
                        setErrText('please_complete_all_information')
                    } else if (hasSkuError && hasBarcodeError) {
                        setErrText('please_complete_all_information')
                    } else if (hasSkuError && hasPriceError) {
                        setErrText('please_complete_all_information')
                    } else if (hasBarcodeError && hasPriceError) {
                        setErrText('please_complete_all_information')
                    } else if (hasSkuError) {
                        setErrText(product.error_sku)
                    } else if (hasBarcodeError) {
                        setErrText(product.error_barcode)
                    } else if (hasPriceError) {
                        setErrText(product.error_price)
                    }
                });
            });
        });
    }


    const onSubmit = async () => {
        await showLoading()
        if (onValidateItem()) {
            let res = await onCreateSettingPrice();

            if (res.status) {
                Toast(res.message, 'success');
                // clearData();
                setErrText('');
            } else {
                Toast(res.message, 'error');
            }
        } else {
            checkErrors(data.objects_with_classify)
        }
        await hideLoading()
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


    return (
        <>
            <div className="w-full flex flex-col border border-gray-100 p-3">
                <div className="flex justify-between">
                    <div className='flex flex-row justify-between items-center pb-3'>
                        <div className="flex flex-row items-center space-x-2">
                            <span className='font-medium text-lmd text-gray-700 flex-none'>{t('object_price_list')}:</span>
                            {index === 0 &&
                                <button className='flex justify-center items-center border border-green-500 px-[6px] py-[2px]'>
                                    <span className='text-lmd text-green-500'>{t('default')}</span>
                                </button>
                            }
                            <div className="flex flex-row space-x-3 items-center">
                                {item?.object?.filter(x => x.id != 0).map(itName =>
                                    <Dropdown
                                        trigger={["click"]}
                                        menu={{
                                            items: [
                                                {
                                                    key: 'delete',
                                                    label: t('delete')
                                                }
                                            ],
                                            selectable: true,
                                            onClick: ({ key }) => {
                                                item.object = item?.object?.filter(x => x !== itName)
                                            },
                                            style: {
                                                padding: 0,
                                                borderRadius: 0,
                                            }
                                        }}
                                    >
                                        <div className='relative flex items-center text-ellipsis flex-none justify-center border border-green-500 px-[6px] py-[2px] rounded-[2px] cursor-pointer'>
                                            <span className='text-lmd text-green-500'>{itName?.name}</span>
                                        </div>
                                    </Dropdown>
                                )}
                                <DropdownCustomerObject
                                    onSelect={(value) => item.object = [...item?.object!, value]}
                                    excludeIds={data?.objects_with_classify?.map(x => x.object?.map(obj => obj?.id)).flat()}
                                />

                                {item?.error_object && <span className=' font-normal text-lsm text-red-300 flex-none'>{t(item?.error_object)}</span>}
                            </div>

                        </div>

                    </div>
                    {index === 0 && <button onClick={() => onSubmit()} className="text-blue-400">{t('save2')}</button>}
                    {
                        index > 0 && (
                            <div className="flex gap-3 items-start text-lmd">
                                {/* <button className="text-blue-400">{t('edit')}</button> */}
                                <button onClick={() => onSubmit()} className="text-blue-400">{t('save2')}</button>
                                <button
                                    className="text-red-300"
                                    onClick={() => data.objects_with_classify = data?.objects_with_classify?.filter(x => x !== item)}
                                >
                                    {t('delete')}
                                </button>
                            </div>
                        )
                    }

                </div>
                {
                    errText && <div className="flex justify-start mb-2 items-center">
                        <IconBase icon="warning" size={16} color={Colors.red[300]} />
                        <span className="text-lmd text-red-300">
                            {errText}
                        </span>
                    </div>
                }
                <div className="flex flex-row mb-3">
                    <div className="flex-none flex flex-col">
                        <div className=" h-[72px] flex flex-row border border-r-[0px] border-gray-100 bg-gray-50">
                            {data.classify?.map(x =>
                                <div className="w-[160px] h-full flex flex-none p-3 items-center border-r border-gray-100">
                                    <span className="text-lmd font-medium text-gray-700">{x?.name}</span>
                                </div>
                            )}
                        </div>
                        {item.items?.map((itObj, ind) =>
                            <div className="flex flex-row" key={ind}>
                                <div className="flex flex-row border-l border-b">
                                    <div className="w-[160px] min-h-[40px] flex flex-col flex-none justify-center px-3  border-r border-gray-100">
                                        <span className="text-lmd font-medium text-gray-700">{itObj?.classify1?.value}</span>
                                    </div>
                                    {(data?.classify && data.classify?.length > 1) &&
                                        <div className="w-[160px] flex flex-col border-r">
                                            {itObj.items?.map((itSetting, indIt) =>
                                                <div key={indIt} className={classNames("h-[40px] flex flex-none px-3 items-center border-gray-100",
                                                    { ' border-t': indIt !== 0 }
                                                )}>
                                                    <span className="text-lmd  text-gray-700">{itSetting?.classify2?.value}</span>
                                                </div>
                                            )}
                                        </div>
                                    }
                                </div>
                            </div>
                        )}
                    </div>
                    <div className=" flex flex-col overflow-x-auto border-y border-gray-100">
                        <div className=" h-[70px] flex flex-row  bg-gray-50">
                            <div className=" h-full flex flex-col">
                                <div className="h-full flex justify-center items-center border-b border-r border-gray-100">
                                    <span className="font-medium text-lmd text-gray-700">{t('price')}</span>
                                </div>
                                <div className="h-full flex flex-row">
                                    {data.units?.map((unit, index) =>
                                        <div key={index} className={`w-[160px] flex flex-col flex-none justify-center items-center border-r border-gray-100`}>
                                            <span className="text-md">{unit.counting_unit?.name}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                        {item.items?.map((itObj, ind) =>
                            <div key={ind} className="flex flex-col ">
                                {itObj.items?.map((itSetting, indIt) =>
                                    <div key={indIt} className="h-[40.5px] flex flex-row border-t border-gray-100 ">
                                        {itSetting?.units?.map((unit, j) =>
                                            <div key={j} className={`w-[160px] px-5 flex flex-col flex-none justify-center items-center border-r border-gray-100 ${unit?.error_price ? 'border border-red-300' : 'border-r border-gray-100 '}`}>
                                                <input className="w-full focus:outline-none text-right h-5 border-b"
                                                    value={currencyFormat(unit?.price)}
                                                    onChange={(e) => changPrice(e.target.value, unit)}
                                                />
                                            </div>
                                        )}
                                    </div>

                                )}
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col overflow-x-auto border-y border-gray-100">
                        <div className="h-[70px] flex flex-row  bg-gray-50">
                            <div className="w-[190px] flex-none flex justify-center items-center border-r border-gray-100 py-1">
                                <span className="text-lmd font-medium text-gray-700">{t('sku')}</span>
                            </div>
                            <div className="w-[190px] flex-none flex justify-center items-center">
                                <span className="text-lmd font-medium text-gray-700">{t('barcode')}</span>
                            </div>

                        </div>
                        {item.items?.map((itObj, ind) =>
                            <div key={ind} className="flex flex-col ">
                                {itObj.items?.map((itSetting, indIt) =>
                                    <div key={indIt} className="h-[40.5px] flex flex-row border-t border-gray-100 ">
                                        <div className={`w-[190px] px-5 flex flex-col flex-none justify-center items-center ${itSetting?.error_sku ? 'border border-red-300' : 'border-r border-gray-100 '}`}>
                                            <input className="w-full focus:outline-none text-right h-5 border-b"
                                                value={itSetting?.sku}
                                                maxLength={15}
                                                placeholder={t('sku') || ''}
                                                onChange={(e) => itSetting.sku = e.target.value}
                                            />
                                            {/* itSetting?.error_sku && */}
                                        </div>
                                        <div className={`w-[190px] px-5 flex flex-col flex-none justify-center items-center ${itSetting?.error_barcode ? 'border border-red-300' : 'border-r border-gray-100 '}`}>
                                            <input className="w-full focus:outline-none text-right h-5 border-b"
                                                value={itSetting?.barcode}
                                                maxLength={15}
                                                placeholder={t('enter_barcode') || ''}
                                                onChange={(e) => itSetting.barcode = e.target.value}
                                            />
                                        </div>
                                    </div>

                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* <ItemSettingRangePrice
                items={item?.range_price}
                removeItem={(value) => item.range_price = item?.range_price?.filter(x => x !== value)}
            /> */}

                {/* {((data?.units && data.units?.length > 1) && (data?.units && item.range_price.length < data.units?.length)) &&
                <button className='flex flex-row items-center space-x-1 mb-3' onClick={addRangePrice}>
                    <IconBase icon='add-outline' size={16} color={Colors.blue[400]} />
                    <span className='text-lmd text-blue-400'>{t('add_range_price')}</span>
                </button>
            } */}
            </div>

        </>
    );
})