import { currencyFormat, currencyFormatToInt } from "core-common";
import { RangePriceSettingProduct } from "core-server";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { IconBase } from "web-components";
import { DropdownSelectedUnits } from "./dropdown-selected-unit";

interface IProps {
    items: RangePriceSettingProduct[];
    removeItem?: (value: RangePriceSettingProduct) => void;
}

export const ItemSettingRangePrice = observer(({ items, removeItem }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });

    const onRemoveItemRange = (item) => {
        removeItem && removeItem(item);
    }

    return (
        <div className="flex flex-col mb-3">
            <div className="flex flex-col mt-3">
                <div className="w-full h-[40px] flex flex-row bg-gray-50 border border-gray-200">
                    <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                        <span className="font-medium text-lmd text-gray-900">{t('range_price')}</span>
                    </div>
                    <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                        <span className="font-medium text-lmd text-gray-900">{t('unit')}</span>
                    </div>
                    <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                        <span className="font-medium text-lmd text-gray-900">{t('from')}</span>
                    </div>
                    <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                        <span className="font-medium text-lmd text-gray-900">{t('to')}</span>
                    </div>
                    <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                        <span className="font-medium text-lmd text-gray-900">{t('unit_price')}</span>
                    </div>
                    <div className="w-[105px] flex justify-center items-center">
                        <span className="font-medium text-lmd text-gray-900">{t('action')}</span>
                    </div>
                </div>

                {items?.map((item, index) =>
                    <ItemUnitRangePrice key={index}
                        item={item}
                        removeItem={() => onRemoveItemRange(item)}
                        excludeIds={items.map(x => x?.unit?.id!)}
                    />
                )}
            </div>
        </div>
    );
})

interface IProps2 {
    item: RangePriceSettingProduct;
    removeItem?: () => void;
    excludeIds?: number[];
}

export const ItemUnitRangePrice = observer(({ item, removeItem, excludeIds }: IProps2) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_setting_price' });
    const refInputFrom = useRef<any>();
    const refInputTo = useRef<any>();
    const refInputPrice = useRef<any>();

    const changQtyFrom = (value) => {
        item.from = value;
        if (item?.from && !isNumeric(item?.from)) {
            item.from = 0;
            setTimeout(() => {
                refInputFrom.current?.clearInput();
            }, 200)
        } else {
            item.from = Number(value);
        }
    }
    const changQtyTo = (value) => {
        item.to = value;
        if (item?.to && !isNumeric(item?.to)) {
            item.to = 0;
            setTimeout(() => {
                refInputTo.current?.clearInput();
            }, 200)
        } else {
            item.to = Number(value);
        }
    }
    const changPrice = (value) => {
        item.price = value;
        if (item?.price && !currencyFormat(item?.price)) {
            item.price = 0;
            setTimeout(() => {
                refInputPrice.current?.clearInput();
            }, 200)
        } else {
            item.price = currencyFormatToInt(value);
        }
    }

    return (
        <div className="w-full flex flex-row border border-t-[0px] border-gray-200">
            <div className="flex-1 py-[20px] flex justify-center items-center border-r border-gray-200">
                <span className="font-medium text-lmd text-gray-900">{t('range_price')}</span>
            </div>
            <div className="flex-1 py-[20px] flex justify-center items-center border-r border-gray-200">
                <DropdownSelectedUnits
                    onSelect={(value) => item.unit = value}
                    item={item?.unit}
                    excludeIds={excludeIds}
                />
            </div>
            <div className="flex-1 py-[20px] flex flex-col justify-center items-center border-r border-gray-200">
                <input className="focus:outline-none text-right h-5 border-b"
                    ref={refInputFrom}
                    value={item?.from}
                    onChange={(e) => changQtyFrom(e.target.value)}
                />
                {item?.error_from && <span className=' font-normal text-lsm text-red-300'>{t(item?.error_from)}</span>}
            </div>
            <div className="flex-1 py-[20px] flex flex-col justify-center items-center border-r border-gray-200">
                <input className="focus:outline-none text-right h-5 border-b"
                    ref={refInputTo}
                    value={item?.to}
                    onChange={(e) => changQtyTo(e.target.value)}
                />
                {item?.error_to && <span className=' font-normal text-lsm text-red-300'>{t(item?.error_to)}</span>}
            </div>
            <div className="flex-1 py-[20px] flex flex-col justify-center items-center border-r border-gray-200">
                <input className="focus:outline-none text-right h-5 border-b"
                    ref={refInputPrice}
                    value={currencyFormat(item?.price)}
                    onChange={(e) => changPrice(e.target.value)}
                />
                {item?.error_price && <span className=' font-normal text-lsm text-red-300'>{t(item?.error_price)}</span>}
            </div>
            <div className="w-[105px] flex justify-center items-center">
                <button onClick={removeItem}>
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>
            </div>
        </div>
    )
})