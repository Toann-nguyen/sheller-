import { Dropdown } from "antd";
import { OrderWarehouseModelExtend, ProductImportExtends, WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    data?: OrderWarehouseModelExtend
    product?: ProductImportExtends
}
export const DropDownViewOrderQuantityComplete = observer(({ data, product }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const divRef = useRef<HTMLDivElement>(null)

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full px-2 py-1 bg-blue-50 flex flex-row items-center justify-center border"
    >
        <Dropdown
            arrow
            disabled={!Boolean(data)}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectProduct
                data={data}
                product={product}
                setActiveDropdown={setActiveDropdonw}
            />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <button
                className="flex flex-row items-center font-medium text-lmd w-auto text-blue-400"
            >
                5/{product?.primary_expected_qty}
            </button>
        </Dropdown>
    </div>
})

interface ISelectProductProps {
    data?: OrderWarehouseModelExtend
    product?: ProductImportExtends
    setActiveDropdown: (value: boolean) => void
}

const SelectProduct = observer(({ data, product, setActiveDropdown }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    useMemo(async () => {
        let param = {
            id: data?.linked_inventory_import_lists?.filter(el => el.status == 3).map(el => el.id).join(","),
            include: "products",
        }
        let resDetail = await WarehouseAPI.getInventoryImportLists(param)
        if (resDetail.Status) {
            console.log(resDetail.Data.data)
        }
    }, [data])


    return (
        <div onClick={(e) => e.stopPropagation()} className=" bg-white flex flex-col rounded-b w-[210px] border shadow-lg shadow-cyan-500/50 ">
            <div className="flex flex-rww px-3 py-2 justify-between items-center border-b">
                <span className="text-lmd text-gray-800">{t("complete")} { } {product?.primary_expected_qty}</span>
                <a onClick={() => setActiveDropdown(false)}><IconBase icon="close-outline" size={14} color={Colors.gray[800]} className="cursor-pointer" /></a>
            </div>
            <div className="flex flex-col px-3 py-2 items-start border-b space-y-1">
                <span className="text-lmd text-gray-800">{t("need_import_more")}: { }</span>
                <span className="text-lmd text-gray-800">{t("propose_order")}: {product?.primary_expected_qty} {product?.counting_unit?.name}</span>
                <span className="text-lmd text-gray-800">{t("importted")}: { }</span>
                <span className="text-lmd text-gray-800">{t("recent_imported")}:</span>
                <div className="h-[90px] w-full overflow-auto overflow-y-auto">
                    {data?.linked_inventory_import_lists?.filter(el => el.status == 3).map((item, index) =>
                        <div className="flex flex-col w-full" key={index}>
                            <span className="text-lxs text-blue-400"> - {item?.code}:</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )

})