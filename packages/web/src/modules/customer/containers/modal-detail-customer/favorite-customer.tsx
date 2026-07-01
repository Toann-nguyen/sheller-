import { CustomerModel } from "core-model";
import { CustomerAddWishlistUseCase, CustomerListWishlistUseCase } from "core-modules";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { SelectProductContainer } from "web-container";
import { ItemProductWishlist } from "../../components/customers/detail-customer/popup-detail/item-product-wishlist";
interface IProps {
    customer?: CustomerModel;
}
export const FavoriteCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let [dataWishlist, setDataWishlist] = useState<any[]>([]);
    const getWishlist = async () => {
        let uc = new CustomerListWishlistUseCase(String(customer?.id));
        let res = await uc.process();
        setDataWishlist(res.Data.data);
    }
    useEffect(() => {
        getWishlist();
    }, [customer])

    const updateContact = async () => {
        const res = await CustomerAPI.updateCustomer(customer!.id!, customer);
        if (res.Status) {

        }
    }

    const onAddWishList = async (productId) => {
        showLoading()
        let uc = new CustomerAddWishlistUseCase(String(customer!.id), productId);
        let res = await uc.process();
        if (res.Status) {
            Toast(res.Message, "success")
            getWishlist();
        } else {
            Toast(res.Message, "error")
        }
        hideLoading()
    }

    return <div className="flex flex-col space-y-2 p-3">
        {dataWishlist.map((item, index) =>
            <ItemProductWishlist item={item} key={index}
                refresh={getWishlist}
            />
        )}
        <SelectProductContainer
            isFirstSearch={dataWishlist.length === 0}
            label={t("add")!}
            excludeIds={dataWishlist?.map(x => x.id!)}
            onSelect={(item) => {
                onAddWishList(item.id)

            }} />
    </div>
})