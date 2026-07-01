import classNames from "classnames";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, IProduct } from "core-server";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";

interface IProps {
    item: IProduct;
    refresh: () => void;
}

export const ItemProductWishlist = ({ item, refresh }: IProps) => {
    const [t] = useTranslation("product")
    const { detail, type } = useContactDetailContext();

    const removeWishList = async () => {

        try {
            let params = {
                lead_id: String(detail?.id),
                product_id: String(item.id),
                customer_id: String(detail?.id)
            }
            if (type === "CONTACT") {
                //@ts-ignore
                 delete params.customer_id
            } else {
                //@ts-ignore
                delete params.lead_id
            }
            showLoading();
            let res = await ContactAPI.removeWishlist(params);
            if (res.Status) {
                Toast(res.Message, "success")
                refresh();
            } else {
                Toast(res.Message, "error")
            }
            hideLoading();
        } catch (e) {
            hideLoading();
        }
    }

    return <button className="flex flex-row px-3 py-2 relative border-b space-x-2 w-full group2 justify-between items-center">
        <div className="flex flex-row space-x-2">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className='object-contain w-10 h-10' />
                :
                <img src={item.logo} className='object-contain w-10 h-10' />
            }
            <div className="flex flex-col  items-start">
                <span className="font-medium text-left">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
        </div>
        <button
            onClick={removeWishList}
            className={classNames("w-[50px] group2-hover:visible invisible hover:text-red-400 text-gray-400",
            )}>
            <IconBase icon="delete-outline" size={"16px"} color={"currentColor"} />
        </button>
    </button>
}