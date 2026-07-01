import { Tabs } from "antd";
import classNames from "classnames";
import { SETUP_PICKING_ADDRESS_TYPE } from "core-model";
import { useCreateShippingAccountContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectPos } from "./setup-picking/select-pos";
import { SelectWarehosueAddress } from "./setup-picking/select-warehouse-address";

export const SetUpPickingPoint = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping');
    const { data } = useCreateShippingAccountContext()
    const [activeIndex, setActiveIndex] = useState<number>(data.addressType || SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE)
    const dataTab = [
        {
            id: SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE,
            name: t("storehouse"),
        },
        {
            id: SETUP_PICKING_ADDRESS_TYPE.AT_POS,
            name: t("store"),
        }
    ]

    const renderTab = (id) => {
        switch (id) {
            case SETUP_PICKING_ADDRESS_TYPE.AT_WAREHOUSE:
                return <SelectWarehosueAddress />
            case SETUP_PICKING_ADDRESS_TYPE.AT_POS:
                return <SelectPos />
            default:
                return null;
        }
    };

    return (
        <div className="w-full flex flex-col">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => {
                    setActiveIndex(Number(index))
                    data.addressType = Number(index)
                }}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    )
})