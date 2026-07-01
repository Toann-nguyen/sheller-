import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateGeographyContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListNewProvinceAdding } from "./llist-item-for-new-province-adding";
import { ListSystemProvince } from "./llist-item-system-provinces";

export const TableToAppendProvince = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext();
    const [indexTab, setActiveIndex] = useState(1)

    const dataTab = [
        {
            key: 1,
            label: t('new_province'),
        },
        {
            key: 2,
            label: t('has_now'),
        },
    ]

    return (
        <div className="min-h-[200px]" onClick={(e) => e.stopPropagation()}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row justify-between px-3 bg-blue-50 border-b text-gray-500">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames("py-2 px-2")}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium text-lmd",
                                        { "border-b-[1px] border-blue-600": item.key === indexTab },
                                        { "text-blue-600": item.key === indexTab })} >
                                        {item.label}
                                    </span>
                                </button>
                            )}
                        </div>
                        <div className="flex flex-row cursor-pointer items-center space-x-2">
                            <IconBase icon="excel-outline" size={12} color={Colors.blue[400]} />
                            <span className="text-lxs text-blue-400 underline">{t("add_quick")}</span>
                        </div>
                    </div>
                }
            >
                <Tabs.TabPane
                    key={"1"}
                >
                    <ListNewProvinceAdding />
                </Tabs.TabPane>
                <Tabs.TabPane
                    key={"2"}
                >
                    <ListSystemProvince />
                </Tabs.TabPane>
            </Tabs >

        </div >
    )
})
