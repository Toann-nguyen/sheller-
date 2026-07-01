import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AttachTab } from "./attach";
import { ListProducts } from "./list-product";
import { ShippingTab } from "./shipping";
interface IProps {
}

export const TabMenuquoteContent = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('product_price_quote', { keyPrefix: 'create' });
    const { data } = useCreateExportWarehousesContext();

    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        { key: 1, label: t("service_goods"), },
        { key: 2, label: t('shipping'), },
        { key: 3, label: t('attachments'), },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListProducts />
            case 2:
                return <ShippingTab />
            case 3:
                return <AttachTab />
            default:
                return null;
        }
    };
    return (
        <div className="min-h-[200px] pt-[30px] w-full">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row justify-between items-center pr-3 border-b text-gray-500">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames("px-3 pb-3 pt-2.5", { "border-b border-blue-600": item.key === indexTab })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab }, { "text-gray-700": item.key !== indexTab })} >
                                        {item.label}
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        key={String(item.key)}
                    >
                        {renderTab(item.key)}
                    </Tabs.TabPane>
                )
                }
            </Tabs >
        </div >
    );
})