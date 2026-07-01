import { currencyFormat } from "core-common";
import { ProductContractSimpleDetail } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item: ProductContractSimpleDetail
}

export const ItemViewProductOnly = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    console.log(item.totalTaxIncurred(), "tax")

    return (
        <div className="flex flex-col w-full border-b group2 px-3 py-1.5">
            <div className="flex flex-row ">
                <div className="flex flex-row w-4/12 space-x-2">
                    <div className="flex flex-col space-y-1">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-[144px] aspect-[16/9]" />
                            :
                            <div className="w-[144px] aspect-[16/9] flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-cover" />
                            </div>
                        }
                    </div>
                    <div className="flex flex-col w-full text-left">
                        <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                        <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                        <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                    </div>
                </div>
                <div className=" flex flex-col w-8/12">
                    {item?.expected_qty?.map((itemUnit, i) =>
                        <div key={i} className="flex flex-row w-full">
                            <div className="flex flex-row w-4/12 justify-end items-center">
                                <span className="text-lmd line-clamp-1 text-gray-500">{itemUnit.counting_unit_name}</span>
                            </div>
                            <div className="flex flex-col w-4/12 items-end">
                                <span>{(itemUnit.qty)}</span>
                            </div>
                            <div className="flex flex-col w-4/12 items-end">
                                <span>{currencyFormat(itemUnit.price)}</span>
                            </div>
                            <div className="w-4/12 flex justify-end">
                                <span>{currencyFormat(itemUnit.value_total)}</span>
                            </div>
                            <div className="w-10"></div>
                        </div>
                    )}
                </div>
            </div>
            <div className="w-full flex flex-row">
                <div className="w-4/12 flex flex-row space-x-1.5">
                    <div className="w-16" />
                </div>
                <div className="w-8/12 space-y-1">
                    {item?.taxes?.map((itemTax, index) =>
                        <div key={index} className="w-full flex flex-row ">
                            <div className="w-4/12"></div>
                            <div className="w-4/12"></div>
                            <div className="flex flex-row w-4/12 items-center justify-end">
                                <span>{t('gst')} {itemTax?.name} {itemTax.rate}%</span>
                            </div>
                            <div className="w-4/12 flex justify-end">
                                {item?.expected_qty && item?.expected_qty?.length > 0 && (
                                    <span className="line-clamp-1 truncate">
                                        {currencyFormat(Math.round(itemTax?.rate! * (item.totalProductValue() ?? 0) / 100))}
                                    </span>
                                )}
                            </div>
                            <div className="w-10" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
})