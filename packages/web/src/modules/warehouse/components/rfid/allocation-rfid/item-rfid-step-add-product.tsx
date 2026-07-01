import { Dropdown } from "antd";
import { useAllocationRFIDContext } from "core-modules";
import { TagRFIDWithProduct } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectProductV2 } from "src/based/containers/select-products-v2";
import { IconBase } from "web-components";
interface IProp {
    item: TagRFIDWithProduct;
}
export const ItemAllocationRFIDAddProduct = observer(({ item }: IProp) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();
    return <div className="w-full h-9 items-center flex flex-row group">
        <span className="w-[25%] flex-none px-3">{item.tag_id}</span>
        <div className="w-[35%] flex-none ">
            <SelectProductV2
                onSelect={(value) => {
                    item.product = value;
                    if (item.product.counting_units) {
                        item.counting_unit_id = item.product.counting_units[0].id;
                        item.counting_unit_name = item.product.counting_units[0].name;
                    }

                }}
            >
                <div className="cursor-pointer border-b flex flex-row text-gray-500">
                    {item.product ?
                        <span className="w-full text-black">{item.product.name}</span>
                        :
                        <span className="w-full">{t('select_product')}</span>
                    }

                    <IconBase icon="arrowdown" size={14} color={"currentColor"} />
                </div>
            </SelectProductV2>
        </div>
        <div className="w-[15%] flex-none justify-center flex flex-row">
            <Dropdown
                menu={{
                    items: item.product?.counting_units ? item.product?.counting_units?.map(x => {
                        return {
                            key: x.id!,
                            label: x.name,
                        }
                    }) : [],
                    onClick: (e) => {
                        let couting = item?.product?.counting_units?.find(x => String(x.id) === e.key);
                        if (couting) {
                            item!.counting_unit_id = couting.id;
                            item!.counting_unit_name = couting.name;

                        }
                    }
                }}
            >
                <button className="flex flex-row items-center space-x-1 border-b">
                    <span>{item.counting_unit_name}</span>
                    <IconBase icon="arrowdown" size={16} />
                </button>
            </Dropdown>
        </div>
        <div className="w-[15%] flex-none flex flex-row justify-center px-3">
            {item.product?.barcode || "-"}
        </div>

        <div className="w-[15%] px-3 justify-between flex flex-row">
            <div>
            </div>
            <div className="px-3">
            </div>
        </div>

    </div>
});