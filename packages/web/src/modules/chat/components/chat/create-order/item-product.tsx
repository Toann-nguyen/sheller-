import { mdiHeart, mdiHeartOutline } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCustomerDetailContext, useCustomerManagerStateOrderContext } from "core-modules";
import { IProduct } from "core-server";
import { useRef } from "react";
import { DetailProductModal } from "src/modules/chat/containers/chat/customer-create-orders/detail-product-modal/detail-product-modal";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    item: IProduct;
}

export const ItemProduct = ({ item }: IProps) => {
    const detailProductRef = useRef<any>();
    const { priceTarget, onAddWishList, wishlistData, onRemoveWishList } = useCustomerManagerStateOrderContext();
    const { detail } = useCustomerDetailContext();
    let listPrice = item?.price_settings?.filter(x => x.customer_group_id === priceTarget);
    let listPriceSort = listPrice?.sort((a, b) => a.price! - b.price!);
    let maxPrice = listPriceSort?.[listPriceSort.length - 1];
    let minPrice = listPriceSort?.[0];

    const addWishList = () => {
        onAddWishList(String(detail?.id), String(item.id))
    }

    const removeWishList = () => {
        onRemoveWishList(String(detail?.id), String(item.id))
    }

    return <div className="cursor-pointer flex flex-row px-3 py-2 relative border-b space-x-2 w-full group2 justify-between items-center">
        <div className="flex flex-row space-x-2">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className='object-contain w-10 h-10' />
                :
                <img src={item.logo} className='object-contain w-10 h-10' />
            }
            <div className="flex flex-col  items-start">
                <span className="font-medium text-left">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
                {listPrice && listPrice.length > 1 &&
                    <span>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</span>
                }
                {listPrice && listPrice.length === 1 &&
                    <span>{currencyFormat(listPrice[0].price)} {CURRENCY_MONEY.VND}</span>
                }
            </div>
        </div>
        <div className="flex flex-col space-y-2">
            <button onClick={() => detailProductRef.current?.open()}
                className="border border-blue-600 group2 h-8 flex flex-row items-center rounded text-blue-600
        hover:text-white hover:bg-blue-600 flex-none group2-hover:visible invisible">
                <div className=" group2-hover:border-white w-8 h-8 justify-center items-center flex">
                    <IconBase icon="add-to-cart-outline" size={"16px"} color={"currentColor"} />
                </div>
            </button>
            <button
                onClick={wishlistData.find(x => x.id === item.id) ? removeWishList : addWishList}
                className={classNames("  flex flex-row justify-center items-center group2-hover:visible",
                    { "visible": wishlistData.find(x => x.id === item.id) },
                    { "invisible": !wishlistData.find(x => x.id === item.id) }
                )}>
                <Icon path={wishlistData.find(x => x.id === item.id) ? mdiHeart : mdiHeartOutline} size={"16px"}
                    color={Colors.red[300]}
                />
            </button>
        </div>
        <DetailProductModal ref={detailProductRef} item={item} />
    </div>
}