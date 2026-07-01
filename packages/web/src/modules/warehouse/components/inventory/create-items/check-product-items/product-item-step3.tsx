import { useCreateInventorysContext } from 'core-modules';
import { InventoryProductModel } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView, InputEditing } from "web-components";
import { PositionOfProductItem } from '../common-items/position-of-product-item';

interface IProps {
    item: InventoryProductModel,
    index: number
}

export const ProductItemStep3 = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    return (
        <>
            <div
                className="w-full">
                <div className="w-full flex flex-row border-b-[1px] relative">
                    <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">
                        <div className="flex flex-row space-x-2">
                            {item?.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-[72px] h-10" />
                                :
                                <div className="w-[72px] h-10 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col flex-1 space-y-1">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                                <span className="text-lxs">SKU: {item?.sku}</span>
                                <span className="text-lxs">{t('barcode')}: {item?.barcode}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-[2]">
                        <div className="flex flex-[2] flex-col border-x-[1px] relative">
                            <div className="flex pt-2 flex-col px-3 pb-2 border-b-[1px]">
                                <div className="flex flex-row mb-2">
                                    <span className="w-full text-lmd font-medium">{t("inventory_resault")}</span>
                                </div>
                                <div className="flex flex-row space-x-1">
                                    <div className="flex flex-1 flex-col">
                                        <div className='flex flex-col space-y-1.5'>
                                            {item?.real_qty_checking?.map((element, index) => (
                                                <div key={index} className="flex flex-col space-y-1.5">
                                                    <div className='flex flex-row justify-start space-x-1.5 items-center'>
                                                        <span className="">{t("quantity")}:</span>
                                                        <div className='w-[50px] flex flex-col'>
                                                            <input className="w-full outline-none border-b-[1px] text-center"
                                                                disabled={true}
                                                                onChange={e => { }}
                                                                value={element?.quantity} />
                                                        </div>
                                                        <span className="text-lmd font-normal" >{element.unit?.name}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className={"px-3 py-2 flex-1 bg-blue-50"}>
                                        <div className="h-[49px] w-full text-md text-gray-500">
                                            <InputEditing
                                                disabled={true}
                                                value={item && item?.quality}
                                                onChange={(value) => { item!.quality = value; }}
                                                className='w-full border-b-[1px]'
                                                placeholder={t("quality") || ""} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex py-2 flex-col  border-b-[1px]">
                                <div className="flex flex-row items-center px-3">
                                    <CheckBox
                                        checked={Boolean(item?.isChosePosition)}
                                        onChange={() => {
                                            if (Boolean(item?.isChosePosition)) {
                                                item!.isChosePosition = 0
                                            } else {
                                                item!.isChosePosition = 1
                                            }
                                        }}
                                        size="xs" />
                                    <span className="text-lmd font-medium">{t("positions")}</span>
                                </div>
                                {Boolean(item?.isChosePosition) && <div className="flex flex-col flex-1">
                                    <div className='grid grid-cols-4 gap-3 max-h-[208px] overflow-y-auto px-3'>
                                        {item?.positions?.map((element, index) => (
                                            <PositionOfProductItem
                                                disabled={true}
                                                step={data.step}
                                                key={index}
                                                parent={item}
                                                item={element}
                                                index={index} />
                                        ))}
                                        {/* <div className="bg-gray-50 min-h-[80px] w-[80px] flex flex-row items-center justify-center cursor-pointer"
                                            onClick={() => {
                                                item && addPositionToProduct()
                                            }}
                                        >
                                            <IconBase icon={"add-outline"} size={"17px"} color={Colors.gray[200]} />
                                        </div> */}
                                    </div>
                                </div>}
                            </div>
                            {/* view history */}
                            {/* <div className="w-full bg-gray-50 flex flex-col px-2 py-2 space-y-1">
                <div className="flex flex-row space-x-1 items-center">
                    <span className="text-gray-900 text-lmd font-medium">{t("remain")} {item.viewHistory?.warehouse_name}</span>
                    <span className="text-gray-500 text-lxs">({t("recently_update")}: {item?.viewHistory?.last_update != null ? moment(item?.viewHistory?.last_update).format("HH:mm DD-MM-YYYY") : t("not_update")})</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                    <span className="text-gray-900 text-lmd font-medium">{t("quantity")}</span>
                    {item?.viewHistory?.recent_update_quantitty?.length || [].length > 0 ? item?.viewHistory?.recent_update_quantitty?.map((el, index) => (
                        <span key={index} className="text-lmd font-normal">{el?.name}: {el.qty} {el?.unit?.name}</span>
                    ))
                        : <span className="text-lmd font-normal">{t("not_update")}</span>
                    }
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-gray-900 text-lmd font-medium">{t("position")}</span>
                    <div className="flex flex-col">
                        {item?.viewHistory?.recent_update_position?.length || [].length > 0 ? item?.viewHistory?.recent_update_position?.map((el, index) => (
                            <span key={index} className="text-lmd font-normal">{el?.name}: {el.quantity} {el?.units?.name}</span>
                        ))
                            : <span className="text-lmd font-normal">{t("not_update")}</span>
                        }
                    </div>
                </div>
                <span className="text-lmd"><span className="text-gray-900 text-lmd font-medium">{t("quality")}</span>: {item?.viewHistory?.recent_update_quality || t("not_update")}</span>
            </div> */}
                        </div>
                    </div>
                </div>
            </div >
        </>
    )
})