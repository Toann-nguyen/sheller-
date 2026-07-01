import { useCreateImportWarehousesContext } from "core-modules";
import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, ImageView } from "web-components";


interface Iprops {
    item: ProductImportExtends;
}
// let resolver = classValidatorResolver(ValidateFillRealProductCheckingInformation)

export const ProductItemCheck = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            obj.quantity = Number(value);
        } else {
            obj.quantity = 0;
        }
        return obj.quantity
    }

    return (
        <div className="w-full flex flex-row items-start border-b border-gray-100">
            <div className="w-20 flex flex-row justify-center ">
                <CheckBox checked={item.selected} onChange={() => item.selected = !item.selected} />
            </div>
            <div className="w-4/12 flex-none py-2">
                <div className="flex flex-row space-x-2">
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-[72px] h-[42px]" />
                        :
                        <div className=" w-[72px] h-[42px] flex justify-center items-center border">
                            <img src={"/images/logo.png"} className="object-cover" />
                        </div>
                    }
                    <div className="flex flex-col text-left">
                        <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                        <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                        <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row w-full border-l h-full">
                <div className="flex-[0.3] py-2 px-3 flex flex-col">
                    <span className="text-gray-500 text-lmd">{t("need_import")}</span>
                    <div className="flex flex-col">
                        {item.expected_quantity?.map((itemUnit, index) => (
                            <span key={index} className="font-medium">{itemUnit.quantity} {itemUnit.unit?.name}</span>
                        ))}
                    </div>
                </div>
                <div className="flex-[2] h-full py-2 px-3 flex flex-col border-l">
                    <span className="text-gray-500 text-lmd">{t("check_real")}</span>
                    <div className="flex flex-row items-start space-x-10">
                        <div className="flex flex-col flex-[0.5] items-start space-y-1">
                            {item.real_quanity?.map((itemUnit, index) => (
                                <div className="flex flex-row space-x-1" key={index}>
                                    <input className="focus:outline-none border-b w-14 font-medium focus:ring-2 focus:ring-transparent hover:none text-center"
                                        value={itemUnit?.quantity || 0}
                                        onChange={(e) => {
                                            onChangeQuantity(itemUnit, e.target.value)
                                        }}
                                    />
                                    <span>{itemUnit?.unit?.name}</span>
                                </div>
                            ))}
                            {item.errorNotMatchQuantity && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.errorNotMatchQuantity)}</span>}
                        </div>

                        <div className="flex-1 pl-2 pt-1 pb-2.5 min-h-[40px] flex flex-col justify-center items-start bg-blue-50">
                            <input className="focus:outline-none bg-transparent border-b w-full focus:ring-2 focus:ring-transparent hover:none"
                                placeholder={t("quality") || ""}
                                value={item.quality || ""}
                                onChange={(e) => { item.quality = e.target.value }}
                            />
                            {item.erorrQuality && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t(item.erorrQuality)}</span>}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
})