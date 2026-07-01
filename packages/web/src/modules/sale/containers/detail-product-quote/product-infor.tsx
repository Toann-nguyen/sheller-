import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useProductQuoteDetailsContext } from "core-modules";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

export const ProductInfor = () => {
    const item = useProductQuoteDetailsContext()
    const [t, i18n, ready] = useTranslation("product_price_quote", { keyPrefix: "create" });

    return (
        <div className='flex flex-col flex-1 border border-gray-100' >
            <div className='flex flex-row space-x-2 items-center p-3'>
                <IconBase icon='product-outline' size={16} />
                <span className='font-medium text-lg'>{t("service_goods")}</span>
            </div>
            <div className='flex flex-col '>
                <div className="w-full h-[44px] flex flex-row flex-none items-center bg-gray-50 px-3 py-[6px]">
                    <div className="w-4/12">
                        <span className="font-medium text-lmd text-black capitalize">{t("categories")}</span>
                    </div>
                    <div className="w-8/12 flex ">
                        <div className="w-4/12 flex justify-end">
                            <span className="font-medium text-lmd text-black">{t("unit")}</span>
                        </div>
                        <div className="w-4/12 flex justify-end">
                            <span className="font-medium text-lmd text-black">{t("quantity")}</span>
                        </div>
                        <div className="w-4/12 flex justify-end">
                            <span className="font-medium text-lmd text-black">{t("price_unit")}</span>
                        </div>
                        <div className="w-4/12 flex justify-end">
                            <span className="font-medium text-lmd text-black">{t("total")}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col">
                    {item.products?.map((item, index) => (
                        <div key={index} className="flex flex-col w-full border-b group2 px-3 py-1.5">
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
                    ))}
                </div>
                <div className="flex flex-row justify-end py-3 pr-9">
                    <div className="flex flex-col space-y-3 w-1/4">
                        <span className="font-medium text-md text-black" >{t('net_total', { quantity: item.products?.length || 0 })} ({CURRENCY_MONEY.VND})</span>
                        <span className="font-medium text-md text-black">{t('vat_tax')}</span>
                        <span className="font-medium text-md text-black">{t('shipping_fee')}</span>
                        <span className="font-medium text-llg text-black">{t('grand_total')}</span>
                    </div>
                    <div className="flex flex-col space-y-3">
                        <span className="font-medium text-md text-black">{currencyFormat(item.total_amount_money)}</span>
                        <span className="font-medium text-md text-black">{currencyFormat(item.total_amount_taxes)}</span>
                        <span className="font-medium text-md text-black">{currencyFormat(item.transport?.price) || "0"}</span>
                        <span className="font-medium text-llg text-black">{currencyFormat(item.total_amount)}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
