import { useWarehosuePrintBillContext } from "core-modules";
import { CreatePackingWarehouseModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    data: CreatePackingWarehouseModel
}

export const ProductOfOrderPacking = observer(({ data }: IProps) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { dataPrint } = useWarehosuePrintBillContext();

    return (
        <div className="w-full space-y-4 px-8 pb-20">
            <div className="w-full justify-start flex flex-col">
                <div className="flex flex-col pb-6">
                    <div className="flex flex-col">
                        <span className="text-gray-500">Kho: </span>
                        <span className="font-medium">{data.warehouse && data.warehouse.name}</span>
                    </div>
                    <div className="w-full flex flex-row">
                        <div className=" w-[150px] flex flex-col space-y-1">
                            <span className="text-lmd font-medium">{t("packing_due_date")}:  </span>
                            <span className="text-lmd font-medium">{t("packing_by")}:  </span>
                        </div>
                        <div className=" flex flex-col w-full space-y-1">
                            <span className="text-lmd">{moment(data.due_date).format("DD/MM/YYYY")}</span>
                            <span className="text-lmd">{data.packing_by?.fullname}</span>
                        </div>
                    </div>
                </div>
                {data.data_package && data.data_package.map((item, index) => (
                    <div key={index} className="border w-full">
                        <div className="w-full px-2 py-2 bg-gray-50">
                            <div className=" flex justify-between  items-center bg-gray-50">
                                {dataPrint.is_code_packages && <div className=" flex justify-center items-center space-x-2 ">
                                    <Barcode format="CODE128" value={item?.code!} width={0.9} displayValue={true} fontSize={10} height={33} margin={0} marginLeft={2} marginRight={2} marginBottom={4} background="transparent" />
                                </div>}
                                <span className="font-medium">{t("order")}: # {item.code} </span>
                            </div>
                            {dataPrint.is_template &&
                                <div className="border-t w-full pt-1 flex items-center  text-lxs">
                                    {item.config?.name ? <>  {item.config?.name && item.config?.name},
                                        {item.config?.material && item.config?.material.name},
                                        {item.config?.long && item.config?.long} x
                                        {item.config?.width && item.config?.width} x
                                        {item.config?.height && item.config?.height} </> :
                                        <div className="text-lxs">{t("not_template")}</div>}

                                </div>
                            }
                        </div>
                        {item.products && item.products.map((p, index) => (
                            <div className="flex flex-row px-2 py-3 border-t justify-between">
                                <div className="w-2/3 flex space-x-2 ">
                                    <span className="pr-1">{index + 1}</span>
                                    {dataPrint.is_img_product && <>
                                        {p?.image_ids && p?.image_ids.length > 0 ?
                                            <ImageView id={p.image_ids[0]} className="w-16 h-9" />
                                            :
                                            <img className="w-[50px] h-7 border object-cover"
                                                src="/images/no-data.png"
                                            />
                                        }
                                    </>}
                                    <div className="flex flex-col">
                                        <span className="font-medium">{p.name}</span>
                                        <span className="text-lxs">SKU: {p.sku}</span>
                                    </div>
                                </div>
                                <div className="w-1/3 flex flex-row justify-between items-center h-10">
                                    <div className="w-1/2 flex flex-col">
                                        <div className="text-lxs flex space-x-2">
                                            <span> SL: </span>
                                            <div className="flex flex-col">
                                                {p.quantity && p.quantity.map(q => <span > {q.qty_ordered} {q.counting_unit_name} </span>)}
                                            </div>
                                        </div>
                                    </div>
                                    <Barcode value={p.barcode!} width={1} height={32} fontSize={10} />
                                </div>
                            </div>
                        ))
                        }
                    </div>
                ))}

            </div>
        </div>
    )
})