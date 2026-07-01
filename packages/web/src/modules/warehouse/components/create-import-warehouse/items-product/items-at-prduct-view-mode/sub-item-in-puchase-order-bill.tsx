import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item: ProductImportExtends
}

export const SubItemInPuchaseOrderBill = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });


    return (
        <div className="w-full flex flex-row items-center border-b py-1 px-3 space-x-4">
            <div className="flex-[2] ">
                <div className="flex flex-col">
                    <div className="flex flex-row space-x-[6px]">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-cover" />
                            </div>
                        }
                        <div className="flex flex-col w-full text-left">
                            <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                            <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                            <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                {item.barcode && <Barcode value={item.barcode} width={1} height={44} displayValue={false} marginLeft={0} />}
                <span className='font-normal text-lxs px-[9px]'>{t('code')}: {item.barcode}</span>
            </div>
            <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-500">{t("need_import")}</span>
                {item?.expected_quantity?.map((el, index) => (
                    <span key={index} className="text-md font-medium text-black">{el.quantity} {el.unit?.name}</span>
                ))}
            </div>
        </div>
    )

})