import { Dropdown, Menu } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDetailProductContext } from "src/context/detail-product-context";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const ListVendorDetailProdStore = observer(() => {
    const [isActive, setIsActive] = useState(["1"]); // Chuyển thành mảng chuỗi
    const { data } = useDetailProductContext()
    const [t] = useTranslation("store");
    const items = [
        {
            key: "1",
            label: t('created_at_old'),
        },
        {
            key: "2",
            label: t('created_at_new'),
        },
    ];

    const onSelectType = ({ key }) => {
        setIsActive([key.toString()]);
    };

    return (
        <div className="py-10 w-full flex flex-col bg-white">
            <div className="px-4 py-2.5 w-full flex justify-between text-llg bg-blue-50">
                <span className="text-blue-500">{t("vendor")}</span>
                <Dropdown
                    trigger={["click"]}
                    overlay={
                        <Menu
                            onClick={onSelectType}
                            selectedKeys={isActive}
                        >
                            {items.map(item => (
                                <Menu.Item key={item.key}>
                                    {item.label}
                                </Menu.Item>
                            ))}
                        </Menu>
                    }
                >
                    <button className="space-x-1">
                        <span className="text-lmd font-medium">
                            {isActive[0] === "1" ? t('created_at_old') : t('created_at_new')}
                        </span>
                        <IconBase icon='arrowdown' size={16} color={Colors.gray[500]} />
                    </button>
                </Dropdown>
            </div>
            {data.list_vendor.products.map((item, index) => (
                <div key={index} className=" px-4 py-2 flex w-full text-llg flex-col md:flex-row">
                    <div className=" flex space-x-2">
                        <img src={item.images[0].img} className=" w-[120] h-[70px] md:w-[108px] md:h-[52px] object-contain" />
                        <span>{item.name}</span>
                    </div>
                    <div className="w-full justify-between flex md:justify-end items-center md:space-x-10">
                        <span className="text-red-300">{item.price_sale.to.toLocaleString().replace(/,/g, ".")} VND</span>
                        <button className=" hover:bg-blue-500 rounded-full px-5 py-2 text-white bg-blue-600 text-lxs md:text-md"> {t("visit_pos")} </button>
                    </div>
                </div>
            ))}
        </div>
    );
});
