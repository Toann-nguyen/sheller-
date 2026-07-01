import classNames from "classnames";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ProductExportExtends;
}

export const ItemProductOther = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full flex flex-row group2 pl-3')}>
            <div className="w-full relative flex flex-col pr-3 border-b border-gray-100">
                <div className="w-full flex flex-row ">
                    <div className="w-4/12 flex-none border-r py-2">
                        <div className="flex flex-col">
                            <div className="flex flex-row space-x-[6px]">
                                {item.image_ids && item.image_ids?.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                    :
                                    <div className="w-16 h-9 flex justify-center items-center">
                                        <img src={item.logo} />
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
                    <div className="w-1/12 flex-none px-3 py-2 flex flex-col border-r">
                        <span className="text-gray-500">{t("need_export")}</span>
                        <div className="space-x-2 font-medium">
                            <span>{item.qty_export}</span>
                            <span>{item.counting_units?.find(x => x.id === item.counting_unit_id)?.name}</span>
                        </div>
                    </div>
                    <div className="w-full px-3 py-2 space-x-4 flex flex-row border-r">
                        <div className="flex flex-col w-1/5">
                            <span className="text-gray-500">{t("check_real")}</span>
                            <div className="space-x-2 font-medium">
                                <span>{item.real_qty_export}</span>
                                <span>{item.counting_units?.find(x => x.id === item.counting_unit_id)?.name}</span>
                            </div>
                        </div>
                        <div className="w-2/5 flex justify-start items-center px-4 my-2">
                            <span>{item.quality_export}</span>
                        </div>
                        <div className="w-2/5 flex justify-start items-center ">
                            <span>{item.note}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
})
