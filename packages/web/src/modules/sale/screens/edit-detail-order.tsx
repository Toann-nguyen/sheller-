import { Dropdown } from "antd";
import { EditDetailOrderProvider, useEditDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { IconBase } from "web-components";
import { HeaderEditDetailOrder } from "../containers/edit-detail-order/header";
import { SelectProductOrder } from "../containers/edit-detail-order/select-products";

export const EditDetailOrderScreen = observer(() => {
    const { id } = useParams()

    return <EditDetailOrderProvider id={String(id)}>
        <EditOrderContainer />
    </EditDetailOrderProvider>
});


const EditOrderContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data } = useEditDetailOrderContext();
    const [selectPricing, setSelectPricing] = useState<string>("0")
    const items = [
        {
            key: "0",
            label: t("retail_price"),
            onClick: () => { }
        },
        {
            key: "1",
            label: t("price_vip"),
            onClick: () => { }
        },
    ]


    return <div className=" w-full overflow-y-auto h-full">
        <HeaderEditDetailOrder />
        <div className=" m-3 border rounded p-3  ">
            <div className=" flex flex-row justify-between ">
                <div className=" flex flex-row gap-x-2">
                    <IconBase icon={"product-outline"} size={20} />
                    <span className=" font-medium text-llg">{t("info_product")}</span>
                </div>
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: items,
                        selectable: true,
                        defaultSelectedKeys: [items[0]?.key],
                        onClick: (item) => {
                            setSelectPricing(item.key);
                        }
                    }}
                >
                    <button className='space-x-1 flex flex-row items-center'>
                        <span className='text-lmd font-medium'>
                            {items?.find((x) => x.key === selectPricing)?.label}
                        </span>
                        <IconBase icon='arrowdown' size={'16px'} />
                    </button>
                </Dropdown>
            </div>
            <SelectProductOrder />
        </div>
    </div>
})