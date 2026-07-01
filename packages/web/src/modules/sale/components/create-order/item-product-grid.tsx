import { mdiHeart, mdiHeartOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import { currencyFormat, priceFormatter } from "core-common";
import { useContactDetailContext, useManagerStateOrderContext } from "core-modules";
import { IProduct, IQuantityProduct } from "core-server";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ImageView } from "web-components";
import { DetailProductModal } from "../../containers/detail-product-modal/detail-product-modal";

interface IProps {
    item: IProduct;
}

export const ItemProductGrid = ({ item }: IProps) => {
    const [t] = useTranslation("order", { keyPrefix: 'create_order' });
    const detailProductRef = useRef<any>();
    const { priceTarget, onAddWishList, wishlistData, onRemoveWishList } = useManagerStateOrderContext();
    const { detail } = useContactDetailContext();
    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];


    const addWishList = async (e) => {
        e.stopPropagation();
        try {
            showLoading();
            await onAddWishList(String(detail?.id), String(item.id))
            hideLoading();
        } catch (e) {
            hideLoading();
        }
    }

    const removeWishList = async (e) => {
        e.stopPropagation();
        try {
            showLoading();
            await onRemoveWishList(String(detail?.id), String(item.id))
            hideLoading();
        } catch (e) {
            hideLoading();
        }
    }

    const returnQuantyAvalable = (item: IProduct) => {
        let availableSale: IQuantityProduct[] = []
        if (item.qty) {
            for (let i = 0; i < item.qty?.length; i++) {
                let availableProduct = item.qty[i].qty_detail.available
                for (let i = 0; i < availableProduct?.length; i++) {
                    if (availableSale.find(el => el.counting_unit_id == availableProduct[i].counting_unit_id)) {
                        let index = availableSale.findIndex(el => el.counting_unit_id == availableProduct[i].counting_unit_id)
                        if (availableProduct[i].qty) {
                            availableSale[index].qty! += availableProduct[i].qty!
                        }
                    } else {
                        availableSale.push(availableProduct[i])
                    }
                }
            }
        }
        let itemConvertToSmallUnit: IQuantityProduct = {
            qty: 0,
            counting_unit_name: ""
        }
        let theSamllestUnit = item.counting_units?.[item.counting_units!.length - 1]
        item.counting_units?.forEach(el => {
            let itemUnit = availableSale.find(x => x.counting_unit_id == el.id)
            if (itemUnit && el.ratio) {
                if (availableSale.length == 0) {
                    itemConvertToSmallUnit.qty! += itemUnit.qty! * el.ratio
                    itemConvertToSmallUnit.counting_unit_name = theSamllestUnit?.name
                } if (availableSale.length > 0) {
                    itemConvertToSmallUnit.qty! += itemUnit.qty! * el.ratio
                    itemConvertToSmallUnit.counting_unit_name = theSamllestUnit?.name
                }
            }
        })
        return (
            <span className="text-md">{priceFormatter(itemConvertToSmallUnit.qty)} {itemConvertToSmallUnit.counting_unit_name}</span>
        )
    }

    return (
        <div>
            <button
                onClick={() => detailProductRef.current?.open()}
                className="flex flex-row relative border hover:shadow-lg w-[160px] h-[260px] group2">
                <div className="flex flex-col space-y-2 w-full">
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className='object-cover w-full h-[160px]' />
                        :
                        <img src={item.logo} className='object-cover w-full h-[160px]' />
                    }
                    <div className="flex flex-col  items-start px-2 gap-1.5 pb-2">
                        <span title={item.name} className="font-medium text-lmd text-left line-clamp-1">{item.name}</span>
                        <div className=" w-full text-left truncate ">
                            {listPrice && listPrice.length > 1 &&
                                <span className="text-lmd text-red-300">{currencyFormat(minPrice?.price)} - {currencyFormat(maxPrice?.price)}</span>
                            }
                            {listPrice && listPrice.length === 1 &&
                                <span title={`${currencyFormat(listPrice[0].price)}`} className="text-lmd text-red-300">{currencyFormat(listPrice[0].price)}</span>
                            }
                            {listPrice && listPrice?.length === 0 &&
                                <span className="text-lmd text-red-300">{t("un_has_price")}</span>
                            }
                        </div>
                        <span className="text-gray-500 text-lxs w-full text-left line-clamp-1">{t("quantity")}: {returnQuantyAvalable(item)}</span>
                    </div>
                </div>
                <div className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center  bg-white shadow-md border rounded-full group2-hover:visible invisible">
                    <button
                        onClick={wishlistData.find(x => x.id === item.id) ? removeWishList : addWishList}
                    >
                        {wishlistData.find(x => x.id === item.id) ?
                            <Icon path={mdiHeart} size={"16px"} color={Colors.red[300]} />
                            :
                            <Icon path={mdiHeartOutline} size={"16px"} color={Colors.red[300]} />
                        }
                    </button>
                </div>
            </button>
            <DetailProductModal ref={detailProductRef} item={item} />
        </div>
    )
}