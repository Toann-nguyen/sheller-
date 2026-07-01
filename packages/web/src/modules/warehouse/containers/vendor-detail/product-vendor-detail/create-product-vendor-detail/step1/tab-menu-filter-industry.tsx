import { Tabs } from "antd";
import classNames from "classnames";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListIndustryInVendorDetail } from "./list-industry-in-vendor-detail";

export const TabMenuFilter = () => {
    const [t, i18n, ready] = useTranslation("vendor", { keyPrefix: "detail" });
    const [activeIndex, setActiveIndex] = useState(0)
    const dataTab = [
        {
            id: 0, // PRODUCT_QUOTE_SHEET_TYPE.ALL
            name: t("all"),
        },
        {
            id: 1, // PRODUCT_QUOTE_SHEET_TYPE.SELECTED
            name: t("selected"),
        }
    ]
    const renderTab = (type) => {
        return <ListIndustryInVendorDetail type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ")}>
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, paddingTop: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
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
    </div>
}