import classNames from "classnames";
import { ICountingUnit, ProductPackingReqExtends } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ItemProduct } from "src/modules/warehouse/components/packing-requirements/item-product";
import { CollapseExtend, ImageView } from "web-components";


interface IProps {
    item: ProductPackingReqExtends;

}
export const ItemNewProduct = observer(({ item, }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const [isOpen, setOpen] = useState<boolean>(false);
    const handleClick = () => setOpen(!isOpen)

    let dataUnit: ICountingUnit[] = [];
    item.counting_units.forEach((temp) => {
        if (!item?.request_qty?.find(x => x.counting_unit_id === temp.id)) {
            dataUnit.push(temp)
        }
    })
    console.log("item ingredient_products: ",item.ingredient_products);

    return <div className="flex flex-col w-full border-b py-2 ">
        <div className={classNames(" px-3 py-2 flex space-x-2 w-full items-center justify-center", { 'bg-gray-50 ': isOpen == true })}
            onClick={handleClick}
        >
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-20 h-12 border" />
                :
                <div className="w-20 h-12 flex justify-center items-center">
                    <img src="/images/logo.png" />
                </div>
            }
            <div className="flex flex-col w-1/3">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-gray-700">{t("sku")} {item.sku}</span>
            </div>
            <div className="w-1/4 flex-none">
                <Barcode background="transparent" format="CODE128" value={item.barcode!} width={0.9} height={30} fontSize={10} />
            </div>
            <div className="w-1/5 flex flex-col justify-center items-center">
                <span>{t("add_new")}</span>
                <div className="flex flex-col items-start">
                    {item?.request_qty?.map((obj, i) =>
                        <div key={i} className="flex flex-col items-center">
                            <div className="flex space-x-2">
                                <span >{obj.qty} </span>
                                <span>{obj.counting_unit_name}</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="w-1/5 items-end flex justify-end">
            </div>
        </div>
        <CollapseExtend isOpen={isOpen}>
            <ItemProduct obj={item} />
        </CollapseExtend>
    </div>
})
