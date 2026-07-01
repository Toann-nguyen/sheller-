import { Spin } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { usePosProductListingsContext } from "core-modules";
import { IProduct, IQuantityProduct } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
}
export const ListProductSelection = observer(({ }: IProps) => {
    const { data, loading, isGrid, priceTarget } = usePosProductListingsContext()
    const { cacheStore, sessionStore } = useCoreStores();
    const { t } = useTranslation("pos");

    // let listPrice = item?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    // let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    // let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    // let minPrice = listPriceSort?.[0];

    const onSelectItem = (item: IProduct) => {
        window.eventEmiter.emit("addProductPOS", [item])
    }
    const returnPrice = (item: IProduct) => {
        let groups = item.price_settings?.find(el => el.customer_group_id == priceTarget)
        if (groups) {
            return currencyFormat(groups.price)
        }
        return ""
    }

    const returnQuantyAvalable = (item: IProduct) => {
        let availableSale: IQuantityProduct[] = []
        let listWarehouseAtPos = sessionStore.posAddress?.warehouse
        if (listWarehouseAtPos) {
            for (let i = 0; i < listWarehouseAtPos.length; i++) {
                let warehouse = listWarehouseAtPos[i]
                let qunatityData = item.qty?.find(x => x.warehouse_id == String(warehouse?.id))
                if (qunatityData) {
                    for (let i = 0; i < qunatityData.qty_detail.available.length; i++) {
                        let available = qunatityData.qty_detail.available[i]
                        if (availableSale.find(el => el.counting_unit_id == available.counting_unit_id)) {
                            let index = availableSale.findIndex(el => el.counting_unit_id == available.counting_unit_id)
                            availableSale[index].qty! += available.qty ? available.qty : 0
                        } else {
                            availableSale.push(available)
                        }
                    }
                }
            }
        }

        return availableSale
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-full h-[486px] bg-white flex flex-col overflow-y-auto">

        {!loading &&
            <>
                {isGrid && <div className="grid grid-cols-4 gap-2 ">
                    {data.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden justify-between w-full flex p-2 hover:bg-gray-100 space-x-1.5 border border-gray-100">
                            <div className="flex space-x-2 w-full">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='object-contain w-[54px] h-[54px] border' />
                                    :
                                    <img src={'/images/app/product-image-default.png'} className='w-[54px] h-[54px] object-cover border' />
                                }
                                <div className="flex flex-col gap-2 w-full">
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    <div className="flex flex-row justify-between w-full">
                                        <span className="text-lxs block">{returnPrice(item)}</span>
                                        <span className="text-lxs flex flex-row gap-1">
                                            <span className="flex-none">{t("quantity")}:</span>
                                            <div className="flex flex-col ">
                                                {
                                                    returnQuantyAvalable(item).length > 0 ? returnQuantyAvalable(item).map((el, index) => {
                                                        return (
                                                            <span key={index} className="text-lxs">{el.qty} {el.counting_unit_name}</span>
                                                        )
                                                    })
                                                        : <span className="text-lxs">{0}</span>
                                                }
                                            </div>
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    )}
                </div>}
                {!isGrid && <div className="flex flex-col w-full ">
                    {data.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden justify-between w-full flex px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b border-gray-100">
                            <div className="flex space-x-2 items-center ">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className='object-contain aspect-[16/9] h-[60px] border' />
                                    :
                                    <img src={'/images/app/product-image-default.png'} className='aspect-[16/9] h-[60px] object-cover border' />
                                }
                                <div className="flex flex-col gap-2">
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    <div className="flex flex-col">
                                        <span className="text-lxs block">SKU: {item.sku}</span>
                                        <div className="flex flex-row justify-between items-center w-full gap-[113px]">
                                            <span className="text-lxs block w-[100px]">{returnPrice(item)}</span>
                                            <span className="text-lxs block">
                                                {t("quantity")}: {" "}
                                                {
                                                    returnQuantyAvalable(item).length > 0 ? returnQuantyAvalable(item).map((el, index) => {
                                                        return (
                                                            <span key={index} className="text-md">{el.qty} {el.counting_unit_name} {" "}</span>
                                                        )
                                                    })
                                                        : <span className="text-md">{0}</span>
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                            {item.barcode && <Barcode value={item.barcode} background={"transparent"} width={1} height={30} fontSize={10} />}
                        </div>
                    )}
                </div>}
            </>
        }
        {loading &&
            <div className={classNames("w-full items-center justify-center flex h-[300px]")}>
                <Spin />
            </div>
        }
    </div>
})