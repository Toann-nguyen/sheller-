import classNames from "classnames";
import { ProductInLevelSetsContextType, useCreateContactStatusLevelSetContext } from "core-modules";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";

interface Iprops {
    item: IProduct
    context: any
}

export const ProductAddToLevelSet = observer(({ item, context }: Iprops) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const { dataSelect, setDataSelect } = useContext(context) as ProductInLevelSetsContextType
    const { data } = useCreateContactStatusLevelSetContext()

    const itemIsSelected = () => {
        let exit = data.product_select?.find(el => el.id == item.id)
        return Boolean(exit)
    }

    const handleChangeCheck = (itemSelect) => {
        if (itemIsSelected()) {
            data.product_select = data.product_select.filter(el => el.id != itemSelect.id)
        } else {
            data.product_select.push(itemSelect)
        }
    }

    return (
        <div className={classNames("w-full h-[72px] flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100", {
            "bg-blue-50": itemIsSelected(),
        })}>
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={"/images/logo.png"} className="object-cover" />
                </div>
            }
            <div className="flex flex-col w-full space-y-1 text-left">
                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                <div className="flex flex-col">
                    <span className="text-lxs">SKU: {item.sku}</span>
                    <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                </div>
            </div>
            <CheckBox
                primary
                checked={itemIsSelected()}
                onChange={() => handleChangeCheck(item)}
            />
        </div>
    )
})