import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number
    item?: ProductImportExtends
    context?: any;
}

export const SubItemInReffectBillStep1 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="w-full flex flex-col border-b py-2 px-3">
            <div className="flex flex-row items-start">
                <span className="w-10">{index + 1}</span>
                <div className="flex-[2] ">
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-[6px]">
                            {item?.image_ids && item.image_ids?.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <div className="w-16 h-9 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-col w-full text-left">
                                <span className="text-lmd font-medium text-black mb-1">{item?.name}</span>
                                <span className="text-lxs mb-[2px]">SKU: {item?.sku}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("exported")}</span>
                    {item?.return_quantity_items?.map((el, index) => (
                        <div key={index} >
                            <span className="text-lmd font-medium text-gray-700">{el?.quantity} {el?.unit?.name}</span>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col flex-[1]">
                    <span className="text-lxs text-gray-500">{t("refund")}</span>
                    <div className="flex flex-col flex-[2] space-y-1">
                        {item?.expected_quantity?.map((el, index) => (
                            <div key={index} className="flex flex-row space-x-1">
                                <input className="text-md font-medium text-black bg-transparent focus-within:outline-none w-10 text-center"
                                    value={el.quantity}
                                    onChange={() => { }}
                                />
                                <span className="text-md font-medium text-black">{el.unit?.name}</span>
                            </div>
                        ))
                        }
                    </div>
                </div>
            </div>
        </div >
    )
})