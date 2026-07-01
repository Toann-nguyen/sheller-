import { ExportWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item: ProductImportExtends
    parent?: ExportWarehouseModelExtend
}

export const SubItemInExportBillStep3 = observer(({ parent, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="flex flex-row space-x-2 w-full items-start border-b px-3">
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[72px] h-[42px] mt-2" />
                :
                <div className=" w-[72px] h-[42px] mt-2 flex justify-center items-center border">
                    <img src={"/images/logo.png"} className="object-cover" />
                </div>
            }
            <div className="flex flex-[0.5] flex-col py-2 space-y-1">
                <span className="font-medium text-lmd">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
            <div className="w-[130px] flex-none p-2 flex flex-col border-x">
                <span className=" text-gray-500 text-lmd">{t("need_import")}</span>
                <div className="flex flex-col">
                    {item.expected_quantity?.map((el, i) => (
                        <span key={i} className="font-medium">{el.quantity} {el.unit?.name}</span>
                    ))}
                </div>
            </div>
            <div className=" flex-1 py-2 flex flex-col ">
                <span className="text-gray-500 text-lmd">{t("check_real")}</span>
                <div className="flex flex-row">
                    <div className="flex flex-row space-x-2">
                        <div className="flex flex-col">
                            {item.real_quanity?.map((el, i) => (
                                <div className="flex flex-row space-x-1" key={i}>
                                    <span>{el.quantity}</span>
                                    <span>{el.unit?.name}</span>
                                </div>
                            ))}
                        </div>

                    </div>
                    <div className="flex-[3] text-center">
                        <span>{item.quality}</span>
                    </div>
                </div>
            </div>
        </div >
    )

})

