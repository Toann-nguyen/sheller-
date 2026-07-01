import { Dropdown } from "antd";
import { ExportWarehouseModelExtend, IQuantityCompound, OrderImportwahouseWidthSaleProduct, ProductImportExtends } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    onSelect: (value: ProductImportExtends) => void
    data?: (OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend)
    label: string
}
export const DropDownProductRefund = observer(({ onSelect, data, label }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const divRef = useRef<HTMLDivElement>(null)
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items) => {
        onSelect && onSelect(items)
        setActiveDropdonw(false);
    }

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
    >
        <Dropdown
            arrow
            disabled={!Boolean(data)}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectProduct
                data={data}
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <button
                className="flex flex-row items-center font-medium text-lmd w-auto text-blue-600"
            >
                {data?.products?.length} {label}
            </button>
        </Dropdown>
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: ProductImportExtends) => void;
    keyword?: string;
    data?: (OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend)
}

const SelectProduct = observer(({ onSelect, keyword, data }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const onChangeQuantity = (item, value) => {
        if (!isNaN(value)) {
            item.quantity = value
        } else {
            item.quantity = 0
        }
    }

    const addQuantityToProduct = (item: OrderImportwahouseWidthSaleProduct | ExportWarehouseModelExtend, product: ProductImportExtends) => [
        item.products.forEach((el) => {
            const newExpecteQty = new IQuantityCompound()
            if (el.id === product.id) {
                el.expected_quantity = [...el.expected_quantity, newExpecteQty]
            }
        })
    ]

    return (
        <div onClick={(e) => e.stopPropagation()} className=" bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
            <div className="flex flex-col border-b py-2 px-4 space-y-1">
                <span className="font-medium text-lmd">{data?.code}</span>
                <span className="text-gray-700 text-lxs">{t("create_at")} {moment(data?.created_at).format("dd/mm/yy")}</span>
            </div>
            <div className="flex w-full flex-col border-b py-2 px-4">
                <div className="flex flex-row border items-center space-x-1 p-2">
                    <IconBase icon="search-outline" size={16} color={Colors.black} />
                    <input
                        value={""}
                        placeholder={t("search_product") || ""}
                        className=" focus-within: outline-none w-full"
                        onChange={() => { }}
                    />
                    <IconBase icon="qr-outline" size={16} color={Colors.black} />
                </div>
            </div>

            <div className="w-[700px] h-[300px] overflow-auto overflow-y-auto ">
                {data?.products.map((item, index) =>
                    <div
                        key={index}
                        className="text-ellipsis w-full justify-between items-start flex flex-row px-3 py-2 hover:bg-gray-100 border-b-[1px] border-gray-100">
                        <div className="flex flex-[2] flex-row space-x-1.5">
                            {item.image_ids ? <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <div className="w-16 h-9 flex justify-center items-center">
                                    <img src={"/images/logo.png"} className="itemect-cover" />
                                </div>}
                            <div className="flex flex-1 flex-col text-left">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                                <span className="text-lxs">SKU: {item?.sku}</span>
                            </div>
                        </div>
                        <div className="flex flex-col w-[100px]">
                            <span className="text-lxs text-gray-500">{t("exported")}</span>
                            <div className="flex flex-col space-y-1">
                                {item?.return_quantity_items?.map((el, index) => (
                                    <div key={index} >
                                        <span className="text-lmd font-medium text-gray-700">{el?.quantity} {el?.unit?.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col flex-[1]">
                            <span className="text-lxs text-gray-500">{t("refund")}</span>
                            <div className="flex flex-col flex-[2] space-y-1">
                                {item?.expected_quantity?.map((el, index) => (
                                    <div key={index} className="flex flex-row space-x-1">
                                        <input className="text-md font-medium text-black bg-transparent focus-within:outline-none border-b w-10 text-center"
                                            value={el.quantity}
                                            disabled
                                            onChange={(e) => onChangeQuantity(el, e.target.value)}
                                        />
                                        <span>{el.unit?.name}</span>
                                    </div>
                                ))
                                }
                            </div>
                        </div>
                        <ButtonBase
                            className="rounded-lg"
                            onClick={() => onSelect && onSelect(item)}
                            label={t("refund") || ""}
                            template="ActionBlueOutline"
                            size="xxs"
                        />
                    </div>
                )}
            </div>

        </div>
    )

})