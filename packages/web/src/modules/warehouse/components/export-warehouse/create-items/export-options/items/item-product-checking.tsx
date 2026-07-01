import { Dropdown } from "antd";
import classNames from "classnames";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
    index: number;
    item: ProductExportExtends;
}

export const ItemProductExportChecking = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const onChangeQuantity = (obj, value) => {
        if (!isNaN(value)) {
            item.real_qty_export = value;
        } else {
            item.real_qty_export = undefined;
        }
    }
    return (
        <div className={classNames('w-full flex flex-row group2 pl-3')}>
            <div className="w-full relative flex flex-col pr-3 py-2 border-b border-gray-100">
                <div className="w-full flex flex-row">
                    <div className="w-4/12 pr-4">
                        <div className="flex flex-col">
                            <div className="flex flex-row space-x-[6px]">
                                {item.image_ids && item.image_ids?.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                    :
                                    <div className="w-16 h-9 flex justify-center items-center">
                                        <img src={item.logo} />
                                    </div>
                                }
                                {/* <div className="flex-none">
                                    <Barcode value="12345678901" height={28} width={1} marginLeft={0} fontSize={12} />
                                </div> */}
                                <div className="flex flex-col w-full text-left">
                                    <span className="text-lmd font-medium text-black mb-1">{item.name}</span>
                                    <span className="text-lxs mb-[2px]">SKU: {item.sku}</span>
                                    <span className="text-lxs mb-[2px]">{t('barcode')}: {item.barcode}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-2/12 pr-4">
                        <span className="text-xs">{t("unit")}</span>
                        <Dropdown
                            menu={{
                                items: item.counting_units?.map((x) => {
                                    return {
                                        key: x.id,
                                        label: x.name
                                    } as any
                                }),
                                selectable: true,
                                onClick: (x) => { item.counting_unit_id = Number(x.key) }
                            }}>
                            <div className="flex flex-row space-x-1 items-center">
                                <span className="text-md font-medium text-black">{item.counting_units?.find(x => x.id === item.counting_unit_id)?.name}</span>
                                <IconBase icon="arrowdown" size={"16"} />
                            </div>
                        </Dropdown>
                    </div>
                    <div className="w-2/12 pr-4">
                        <span className="text-xs">{t("quantity")}</span>
                        <input className="focus:outline-none border-b w-14 focus:ring-2 focus:ring-transparent hover:none text-right"
                            value={item.real_qty_export || ""}
                            onChange={(e) => { onChangeQuantity(item, e.target.value) }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
})
