import { Tabs } from "antd";
import classNames from "classnames";
import { IBill, IOrderDetailV3 } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IncomeSheetTabOrder } from "./income-sheet-tab-order";
import { ShippingVendorTabOrder } from "./shipping-vendor-tab-order";
import { TaxAddressTabOrder } from "./tax-address-tab-order";

interface IProps {
    order: IOrderDetailV3;
    bills: IBill[];
}
export const InfoOrderV3 = observer(({ order, bills }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
    const [indexTab, setActiveIndex] = useState(1)



    const dataTab = [
        {
            key: 1,
            label: t("shipping"),
        },
        {
            key: 2,
            label: t('bills'),
        },
        {
            key: 3,
            label: t('vat'),
        },

    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ShippingVendorTabOrder order={order} />
            case 2:
                return <IncomeSheetTabOrder order={order} />
            case 3:
                return <TaxAddressTabOrder order={order} />
            default:
                return null;
        }
    };
    return (
        <div className="h-[172px]" >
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
                                    className={classNames("px-3 py-0.5 text-lmd", { "border-b border-blue-600": item.key === indexTab })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames({ "text-blue-600": item.key === indexTab }, { "text-gray-700": item.key !== indexTab })} >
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
    )
})
