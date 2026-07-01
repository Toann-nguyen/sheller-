
import { CURRENCY_MONEY } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from "core-common";
import { CustomerModel } from "core-model";
import { CustomerAddWishlistUseCase, CustomerListWishlistUseCase, CustomerRemoveWishlistUseCase } from "core-modules";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import * as React from 'react';
import { useTranslation } from "react-i18next";
import { DropdownSelectionProduct } from "src/based/containers/dropdown-selection-product";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView } from "web-components";

interface IProps {
    customer?: CustomerModel;
}
export const ProductFavouriesContact = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [wishlists, setWishlists] = React.useState<IProduct[]>([]);
    const getDataWishlist = async () => {
        let uc = new CustomerListWishlistUseCase(String(customer?.id));
        let res = await uc.process();
        setWishlists(res.Data.data);
    }
    React.useMemo(async () => {
        if (customer)
            getDataWishlist()
    }, [customer])

    const onAddWishList = async (item) => {
        showLoading()
        let uc = new CustomerAddWishlistUseCase(String(customer?.id), item.id);
        await uc.process();
        hideLoading()
        getDataWishlist();
    }

    const onRemoveWishList = async (item) => {
        showLoading()
        let uc = new CustomerRemoveWishlistUseCase(String(customer?.id), item.id);
        await uc.process();
        hideLoading()
        getDataWishlist();
    }


    const renderItem = (item, index) => {
        let maxPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === 0).reduce(function (prev, curr) {
            return prev.price! > curr.price! ? prev : curr;
        }) : {
            price: 0,
        };
        let minPrice = item?.price_settings && item.price_settings.length > 0 ? item?.price_settings?.filter(x => x.customer_group_id === 0).reduce(function (prev, curr) {
            return prev.price! < curr.price! ? prev : curr;
        }) : {
            price: 0,
        };
        return <div key={index} className="cursor-pointer flex flex-row w-full space-x-2 group">
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[34px] h-[34px] flex-none" />
                :
                <img className="w-[34px] h-[34px] border object-cover flex-none"
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-col w-full items-start space-y-1">
                <div className="flex flex-row items-center space-x-2">
                    <span className="font-medium text-lmd">{item.name}</span>
                    <button onClick={() => onRemoveWishList(item)}
                        className="hover:text-red-400 text-gray-500 invisible group-hover:visible">
                        <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                    </button>
                </div>
                <div className="flex flex-col items-start w-full text-lxs space-y-1">
                    <span>SKU: {item.sku}</span>
                    {item?.price_settings && item?.price_settings.filter(x => x.customer_group_id === 0)?.length > 1 ?
                        <div className="flex flex-row text-">
                            <span>{currencyFormat(minPrice?.price)} {CURRENCY_MONEY.VND}</span>
                            <span> - </span>
                            <span>{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</span>
                        </div>
                        :
                        <span className="text-lmd">{currencyFormat(maxPrice?.price)} {CURRENCY_MONEY.VND}</span>
                    }
                </div>
            </div>
        </div>
    }


    return (
        <div className="w-full mt-4 px-2">
            <div className="flex flex-row justify-between">
                <span className="font-medium text-gray-700 text-lmd">{t("favorite")} ({wishlists.length || 0})</span>
                {checkPermission(GroupCodeKey.lead)?.find(x => x === PermissionShortKey.update) &&
                    <DropdownSelectionProduct onSelect={onAddWishList}>
                        <button>
                            <span className="text-blue-400">{t("choice")}</span>
                        </button>
                    </DropdownSelectionProduct>
                }
            </div>
            {wishlists.length > 0 ?
                <div className="space-y-2 w-full">
                    {wishlists.map((item, index) =>
                        renderItem(item, index)
                    )}
                </div>
                :
                <span>{t('not_favorite_product')}</span>
            }
        </div>
    );
})