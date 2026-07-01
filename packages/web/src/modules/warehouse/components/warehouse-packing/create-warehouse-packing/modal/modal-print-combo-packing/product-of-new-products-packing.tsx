import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
import { Signature } from "./signature";

export const ProductOfNewProductPacking = observer(({ data }) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tW,] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { dataPrint } = useWarehosuePrintBillContext();

    return (
        <div className="w-full space-y-4 px-8 ">
            <div className="w-full justify-start flex flex-col">
                <div className="flex flex-row justify-between">
                    <div className="flex flex-col pb-6 w-2/3">
                        <div className="flex flex-col">
                            <span className="text-gray-500">Kho: </span>
                            <span className="font-medium">{data.warehouse && data.warehouse.name}</span>
                        </div>
                        <div className="w-full flex flex-row">
                            <div className=" w-[150px] flex flex-col space-y-1">
                                <span className="text-lmd font-medium">{t("packing_due_date")}:  </span>
                                <span className="text-lmd font-medium">{t("done_at")}:  </span>
                                <span className="text-lmd font-medium">{t("packing_by")}:  </span>
                            </div>
                            <div className=" flex flex-col w-full space-y-1">
                                <span className="text-lmd">{moment(data.due_date).format("DD/MM/YYYY")}</span>
                                <span className="text-lmd">{moment().format("DD/MM/YYYY HH:mm:ss")}</span>
                                <span className="text-lmd">{data.packing_by?.fullname}</span>
                            </div>
                        </div>
                    </div>
                    {data.step === 5 && <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-32 left-[70%] border-2 border-red-300 rounded-[2px] origin-bottom -rotate-12">
                        <div className="w-full h-full flex justify-center items-center border border-red-300 rounded-[2px]">
                            <span className="font-medium text-xl text-red-300 uppercase">{tW('completed')}</span>
                        </div>
                    </div>}
                </div>
                <span className="font-medium pb-2">I. {t("combo_done")}</span>
                {data.dataNewProduct && data.dataNewProduct.map((item, index) => (
                    <>
                        {item.products.map((p, index) => (
                            <div key={index} className="border w-full">
                                <div className="h-[52px] flex flex-row justify-between items-center bg-gray-50 p-2  border-b">
                                    <div className="flex flex-row space-x-1">
                                        {dataPrint.is_img_combo && <>
                                            {p?.image_ids && p?.image_ids.length > 0 ?
                                                <ImageView id={p.image_ids[0]} className="w-[72px] h-10" />
                                                :
                                                <img className="w-[72px] h-10 border object-cover"
                                                    src="/images/no-data.png"
                                                />
                                            }
                                        </>}
                                        <div className="flex flex-col space-y-1">
                                            <span className="font-medium">{p.name}</span>
                                            <span className="text-lxs">SKU:  {p.sku}</span>
                                        </div>
                                    </div>
                                    <div className=" text-lxs flex flex-col space-y-1 justify-end items-center">
                                        <span className="">{t("packaged")}</span>
                                        <span className="font-medium">
                                            {/* {ratioQty(p)!} */}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex felx-row justify-between font-medium text-lxs p-2 ">
                                    <span>{t("in_combo")}:</span>
                                    {dataPrint.is_template && <>
                                        {p.config?.name ? <span>{p.config?.name},
                                            {p.config?.material.name},
                                            {p.config?.width}x{p.config?.height} (mm)
                                        </span>
                                            : <span className="text-lxs">{t("not_template")}</span>}
                                    </>
                                    }
                                </div>
                                {p.ingredient_products && p.ingredient_products.map((temp, i) => (
                                    <div key={Math.random()} className=" w-full p-2 border-t flex flex-row justify-between ">
                                        <div className="flex space-x-1">
                                            <span className="font-medium pr-1">{i + 1}</span>
                                            {dataPrint.is_img_product && <>
                                                {temp?.image_ids && temp?.image_ids.length > 0 ?
                                                    <ImageView id={temp.image_ids[0]} className="w-[50px] h-7" />
                                                    :
                                                    <img className="w-[50px] h-7 border object-cover"
                                                        src="/images/no-data.png"
                                                    />
                                                }
                                            </>}
                                            <div className="flex flex-col">
                                                <span className="font-medium">{temp.product_name}</span>
                                                <span className=" text-lxs ">{temp.product_sku}</span>
                                            </div>
                                        </div>
                                        <div className="w-[100px] flex items-center justify-center flex-col text-lxs">
                                            {temp.real_qty && temp.real_qty.map(qty =>
                                                <span>{qty.qty}  {qty.counting_unit_name}</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ))
                        }
                    </>

                )
                )}
            </div>
            <Signature />
        </div>
    )
})
