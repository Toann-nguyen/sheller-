import classNames from "classnames";
import { ExportOrderExtends } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ExportOrderExtends;
}

export const ItemOrderExportPackingDone = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-col mt-1', { "mt-1": index == 0 })}>
            <div className='w-full flex flex-col py-2 px-3 bg-gray-50' >
                <span className="font-medium">#{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div>
            <div className="flex flex-row border-t">
                <div className="w-full">
                    {item.sales_order_items?.map((obj, i) =>
                        <div className="flex flex-row space-x-2 w-full items-start border-b px-3" key={index}>
                            {obj.image_ids && obj.image_ids?.length > 0 ?
                                <ImageView id={obj.image_ids[0]} className="w-[72px] h-[42px] mt-2" />
                                :
                                <div className=" w-[72px] h-[42px] mt-2 flex justify-center items-center border">
                                    <img src={"/images/logo.png"} className="object-cover" />
                                </div>
                            }
                            <div className="flex flex-[0.5] flex-col py-2 space-y-1">
                                <span className="font-medium text-lmd">{obj.name}</span>
                                <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                            </div>
                            <div className="w-[130px] flex-none p-2 flex flex-col border-x">
                                <span className=" text-gray-500 text-lmd">{t("need_export")}</span>
                                <div className="flex flex-col">
                                    {obj.quantity?.map((el, i) => (
                                        <span key={i} className="font-medium">{el.qty_ordered} {el.counting_unit_name}</span>
                                    ))}
                                </div>
                            </div>
                            <div className=" flex-1 py-2 flex flex-col ">
                                <span className="text-gray-500 text-lmd">{t("check_real")}</span>
                                <div className="flex flex-row w-full">
                                    <div className="flex flex-row space-x-2 flex-1">
                                        <div className="flex flex-col">
                                            {obj.real_qty_export?.map((el, i) => (
                                                <div className="flex flex-row space-x-1" key={i}>
                                                    <span>{el.quantity}</span>
                                                    <span>{el.unit?.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex-[2] text-center">
                                        <span>{obj.quality_export}</span>
                                    </div>
                                </div>
                            </div>
                        </div >
                    )}
                </div>
            </div>
        </div>
    );
})

