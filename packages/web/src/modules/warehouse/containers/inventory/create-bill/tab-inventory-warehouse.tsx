import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_OPTION_TYPE, INVENTORY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListInventory } from "./list-item-check/list-inventory";
import { UploadDocuments } from "./tab-container/upload-documents";
import { TabVieMode } from "./tab-viewmode";

interface IProps {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void;
}

export const TabInventoryWarehouse = observer((props: IProps) => {
    const { data } = useCreateInventorysContext()
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [indexTab, setActiveIndex] = useState(1)

    const renderTabLabel = () => {
        if (data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_PRODUCT)
            return t("product")
        if (data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_POSITION)
            return t("position_per_product")
        if (data.referece_type == INVENTORY_TYPE.CHECK_ORDER)
            return t("order_per_product")
        if (data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION)
            return t("bill_per_product")
        return null
    }

    const dataTab = [
        {
            key: 1,
            label: renderTabLabel(),
        },
        {
            key: 2,
            label: t('documents'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListInventory onCheckProuductCallBack={props.onCheckProuductCallBack} />
            case 2:
                return <UploadDocuments />;
            default:
                return null;
        }
    };

    return (
        <Tabs
            onClick={() => window.eventEmiter.emit('hide_menu')}
            hideAdd
            tabBarStyle={{ marginBottom: '0' }}
            activeKey={String(indexTab)}
            onChange={(value) => setActiveIndex(Number(value))}
            renderTabBar={() =>
                <div className="flex flex-row justify-between px-3 border-b border-gray-100 text-gray-500">
                    <div className="flex flex-row">
                        {dataTab.map((item, index) =>
                            <button
                                key={index}
                                className={classNames("px-3 py-2", { "border-b border-blue-600": item.key === indexTab })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
                                    e.stopPropagation()
                                }}>
                                <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab })} >
                                    {item.label}
                                </span>
                            </button>
                        )}
                    </div>
                    <TabVieMode />
                </div >
            }
        >
            {
                dataTab.map((item, index) =>
                    <Tabs.TabPane
                        key={String(item.key)}
                    >
                        {renderTab(item.key)}
                    </Tabs.TabPane>
                )
            }
        </Tabs >
    );
})