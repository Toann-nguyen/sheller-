import { Dropdown } from "antd";
import { ExportWarehouseModelExtend, PackageImportExtend } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    onSelect: (value: PackageImportExtend) => void
    data?: (ExportWarehouseModelExtend | any)
    label: string
}
export const DropDownPackageRefund = observer(({ onSelect, data, label }: IProps) => {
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
            dropdownRender={()=><RollbackPackage
                data={data}
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            <button
                className="flex flex-row items-center font-medium text-lmd w-auto text-blue-600"
            >
                {data?.packages?.length} {label}
            </button>
        </Dropdown>
    </div>
})

interface IPropPackage {
    onSelect?: (item: PackageImportExtend) => void;
    keyword?: string;
    data?: (ExportWarehouseModelExtend)
}

const RollbackPackage = observer(({ onSelect, keyword, data }: IPropPackage) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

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
                {data?.packages?.map((item, index) =>
                    <div
                        key={index}
                        className="text-ellipsis w-full justify-between items-start flex flex-row px-3 py-2 hover:bg-gray-100 border-b-[1px] border-gray-100">
                        <span className="text-lmd text-gray-700 font-medium">{item.code}</span>
                        <div className="flex flex-1 flex-col items-center space-y-1">
                            <span className="text-lmd text-gray-500">{t("type_packing")} (mmm)</span>
                            <span className="text-lmd text-gray-700 font-medium">{item?.specification_name}, {item?.material_name}, {item?.long}x{item?.width}x{item?.height}</span>
                        </div>
                        <div className="flex flex-1 flex-col items-center space-y-1">
                            <span className="text-lmd text-gray-500">{t("mass")} gram</span>
                            <span className="text-lmd text-gray-700 font-medium">{item?.weight ? (item?.weight) : 0}</span>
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