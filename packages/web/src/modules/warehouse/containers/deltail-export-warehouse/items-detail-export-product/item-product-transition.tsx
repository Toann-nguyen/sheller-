import classNames from "classnames";
import { WarehouseTransferModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: WarehouseTransferModelExtend;
}

export const ItemProductTransition = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-col', { "mt-1": index == 0 })}>
            {item.type_temp === 'other' ?
                <div className="flex-none flex flex-row items-center px-3 py-2 bg-gray-50 border-b h-12">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
                :
                <div className="flex-none flex flex-col py-2 w-full border-b px-3 bg-gray-50">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            }
            <div className="flex flex-col">
                {item.items?.map((obj, i) =>
                    <div key={i} className="w-full flex flex-row border-b py-1 px-3">
                        <div className="w-4/12 flex-none pr-4">
                            <div className="flex flex-col">
                                <div className="flex flex-row space-x-3">
                                    {obj.image_ids && obj.image_ids?.length > 0 ?
                                        <ImageView id={obj.image_ids[0]} className="w-[72px] h-[42px]" />
                                        :
                                        <div className=" w-[72px] h-[42px] flex justify-center items-center border">
                                            <img src={"/images/logo.png"} className="" />
                                        </div>
                                    }
                                    <div className="flex flex-1 flex-col text-left">
                                        <span className="text-lmd font-medium text-black mb-1">{obj.name}</span>
                                        <span className="text-lxs mb-[2px]">SKU: {obj.sku}</span>
                                        <span className="text-lxs mb-[2px]">{t('barcode')}: {obj.barcode}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col w-32 px-3 border-r items-center border-dashed">
                            <span className="text-gray-500">{t("need_export")}</span>
                            <div className="flex flex-col">
                                {obj.qty_export?.map((el, i) => (
                                    <span key={i} className="font-medium">{el.quantity} {el.unit?.name}</span>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-1 flex-row">
                            <div className="flex flex-col w-56 px-3">
                                <span className="text-gray-500">{t("check_real")}</span>
                                <div className="flex flex-col">
                                    {obj.real_qty_export?.map((el, i) => (
                                        <div className="flex flex-row space-x-1" key={i}>
                                            <span>{el.quantity}</span>
                                            <span>{el.unit?.name}</span>
                                        </div>
                                    ))}
                                </div>
                                {/* <span className="font-medium">{obj.real_qty_export} {obj.counting_unit?.name}</span> */}
                            </div>
                            <div className="flex flex-row w-full items-center justify-center">
                                <span>{obj.quality_export}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
})
