import { Dropdown } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateProductSettingPriceContext } from "core-modules";
import { ObjectOnlyUnitSettingPrice, RangePriceSettingProduct } from "core-server";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { DropdownCustomerObject } from "../setting-price/dropdown-customer-object";
import { ItemSettingRangePrice } from "../setting-price/item-setting-range-price";


interface IProps {
    item: ObjectOnlyUnitSettingPrice;
    index: number;
}

export const ItemObjectOnlyUnitProductDetail = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'detail' });
    const refInputPrice = useRef<any>();
    const { data, addNewObjectGroup, clearData, onValidateItem, onCreateSettingPrice } = useCreateProductSettingPriceContext();

    const addRangePrice = () => {
        let newItem = new RangePriceSettingProduct();
        item.range_price = [...item?.range_price, newItem]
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

    const onSubmit = async () => {
        await showLoading()
        if (onValidateItem()) {
            let res = await onCreateSettingPrice();

            if (res.status) {
                Toast(res.message, 'success');
                // clearData();
            } else {
                Toast(res.message, 'error');
            }
        }
        await hideLoading()
    }


    return (
        <div className="w-full flex flex-col">
            <div className='flex flex-row justify-between items-center p-3 bg-gray-50'>
                <div className="flex flex-row items-center space-x-2 w-full">
                    <span className='font-medim text-lmd text-black flex-none'>{t('apply_group')}:</span>
                    {index === 0 &&
                        <div className='flex justify-center flex-none items-center border border-green-500 px-[6px] py-[2px] rounded-[2px]'>
                            <span className='text-lmd text-green-500'>{t('default')}</span>
                        </div>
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
                {index === 0 && <button onClick={() => onSubmit()} className="text-blue-400">{t('save2')}</button>}
                {
                    index > 0 && (
                        <div className="flex gap-3 items-start text-lmd">
                            {/* <button className="text-blue-400">{t('edit')}</button> */}
                            <button onClick={() => onSubmit()} className="text-blue-400">{t('save2')}</button>
                            <button
                                className="text-red-300"
                                onClick={() => data.objects = data?.objects?.filter(x => x !== item)}
                            >
                                {t('delete')}
                            </button>
                        </div>
                    )
                }
            </div>

            <div className="w-full flex-col p-4 space-y-[10px]">
                {item.units?.map((x, index) =>
                    <div key={index} className="flex flex-row space-x-2">
                        <div className="w-[135px] flex flex-none justify-end">
                            <span className="text-md text-gray-700">{t('price')}:</span>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex flex-row space-x-1">
                                <input className="focus:outline-none text-right h-5 border-b"
                                    ref={refInputPrice}
                                    value={currencyFormat(x?.price)}
                                    onChange={(e) => changPrice(e.target.value, x)}
                                />
                                <span className="text-md text-gray-700">{CURRENCY_MONEY.VND}/{x.counting_unit?.name}</span>
                            </div>
                            {x?.error_price && <span className=' font-normal text-lsm text-red-300'>{t(x?.error_price)}</span>}
                        </div>
                    </div>
                )}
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