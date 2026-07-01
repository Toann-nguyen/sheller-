import { ExportOrderExtends } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CollapseExtend, ImageView } from "web-components";

interface IProps {
    index: number;
    item: ExportOrderExtends;
}

export const ItemOrderPacking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isShow, setShow] = useState(true);

    return (
        <div className='w-full flex flex-col pl-3 border-b'>
            <button onClick={() => setShow(!isShow)}
                className="flex-none flex flex-col py-2 bg-gray-50 mt-1">
                <span className="font-medium">#{item.code}</span>
                <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </button>
            <CollapseExtend isOpen={isShow}>
                <div className="flex flex-row border-t">
                    <div className="w-full">
                        {item.sales_order_items?.map((obj, i) =>
                            <div className="flex flex-row space-x-2 w-full items-start" key={index}>
                                {obj.image_ids && obj.image_ids?.length > 0 ?
                                    <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                                    :
                                    <div className="w-16 h-9 flex justify-center items-center">
                                        <img src={'/images/logo.png'} />
                                    </div>
                                }
                                <div className="flex flex-col w-[300px] py-2 flex-none space-y-1">
                                    <span className="font-medium text-lmd">{obj.name}</span>
                                    <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                                </div>
                                <div className="w-[130px] flex-none p-2 flex flex-col border-x">
                                    <span className=" text-gray-500">{t("need_export")}</span>
                                    <span className="font-medium">{obj.qty_ordered} {obj.counting_unit_name}</span>
                                </div>
                                <div className="w-full py-2 flex flex-col ">
                                    <span className="text-gray-500">{t("check_real")}</span>
                                    <div className="flex flex-row">
                                        <div className="flex flex-row space-x-2">
                                            <span>{t("quantity")}:</span>
                                            <span>{obj.real_qty_export}</span>
                                            <span>{obj.counting_unit_name}</span>
                                        </div>
                                        <div className="flex-[3] text-center">
                                            <span>{obj.quality_export}</span>
                                        </div>
                                    </div>
                                </div>
                            </div >
                        )}
                    </div>
                </div>
            </CollapseExtend>
        </div>
    );
})

