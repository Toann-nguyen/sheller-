import { AddWishlistUseCase, CustomerAddWishlistUseCase, CustomerListWishlistUseCase, ListWishlistUseCase, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { SelectProductContainer } from "web-container";
import { ItemProductWishlist } from "../../components/detail-contact/popup-detail/item-product-wishlist";
interface IProps {
}
export const FavoriteContact = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, type } = useContactDetailContext();
    let [dataWishlist, setDataWishlist] = useState<any[]>([]);
    const getWishlist = async () => {
        let uc;
        if (type === "CONTACT") {
            uc = new ListWishlistUseCase(String(detail?.id));
        } else {
            uc = new CustomerListWishlistUseCase(String(detail?.id));
        }
        let res = await uc.process();
        setDataWishlist(res.Data.data);
    }
    useEffect(() => {
        getWishlist();
    }, [detail])


    const onAddWishList = async (productId) => {
        showLoading()
        let uc;
        if (type === "CONTACT") {
            uc = new AddWishlistUseCase(String(detail!.id), productId);
        } else {
            uc = new CustomerAddWishlistUseCase(String(detail!.id), productId);
        }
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