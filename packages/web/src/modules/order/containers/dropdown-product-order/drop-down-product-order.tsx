import { Dropdown } from "antd";
import { ISaleOrderItem } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView, ListEmpty } from "web-components";

interface IProps {
    isOpen: boolean;
    setOpen: (value: boolean) => void;
    products: ISaleOrderItem[];
}

export const DropdownProductOrder = ({ isOpen, setOpen, products }: IProps) => {
    const [isActiveDropdown, setActiveDropdown] = useState(false);

    return (
        <Dropdown
            dropdownRender={()=>
                <ContentDropdown
                    datas={products}
                />
            }
            open={isOpen}
            placement='bottom'
            trigger={['click']}
            arrow={{ pointAtCenter: true }}
            onOpenChange={(value) => setOpen(value)}
        >
            <button className="text-blue-400">
                <IconBase icon="infor-outline" size={14} color="currentColor" />
            </button>
        </Dropdown >
    )
}

interface IProps2 {
    datas: ISaleOrderItem[];
}

const ContentDropdown = ({ datas }: IProps2) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })

    return <div className="flex flex-col h-[370px] w-[600px] overflow-y-auto bg-white rounded-sm text-lmd text-gray-700 shadow-lg">
        {(datas && datas?.length > 0) ? datas?.map((item, index) => {
            return (
                <div key={item?.barcode} className="flex flex-row gap-1 p-3 border-b border-gray-100 hover:bg-gray-50">
                    <ImageView id={item?.image_ids?.[0]} className="w-[72px] h-[40px] flex-none rounded-sm object-cover" />
                    <div className="w-full flex flex-col gap-1">
                        <span className="font-medium line-clamp-1">{item?.name}</span>
                        <div className="flex flex-col gap-[1px]">
                            <span className="text-lxs">Barcode: {item?.barcode}</span>
                            <span className="text-lxs">SKU: {item?.sku}</span>
                        </div>
                    </div>
                    <span className="w-[60px] h-full flex items-center justify-end flex-none">{item?.quantity?.[0].qty_ordered} {item?.quantity?.[0]?.counting_unit_name}</span>
                </div>
            )
        }) :
            <ListEmpty
                icon={<IconBase icon="product-outline" size={60} color={Colors.gray[500]} />}
                title={t('no_data')}
            />
        }

    </div>
}