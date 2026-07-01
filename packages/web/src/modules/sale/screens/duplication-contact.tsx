
import { Tabs } from "antd";
import classNames from "classnames";
import { STATUS_HISTORIES_CONTACT } from "core-model";
import { ManagementDuplicationContactProvider } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HeaderDuplicationContact } from "../containers/filter-duplication-v2/header-filter-contact";
import { ListDuplicationContact } from "../containers/filter-duplication-v2/list-duplication-contact";
export const DuplicationContactScreen = observer(() => {
    return <ManagementDuplicationContactProvider>
        <ListData />
    </ManagementDuplicationContactProvider>
})
export const ListData = observer(() => {
    const [t] = useTranslation('filter-contact');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ALL,
            name: t("all"),
        },
        {
            id: STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING,
            name: t("filling"),
        },
        {
            id: STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED,
            name: t("wait_handle"),
        },
        {
            id: STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTED,
            name: t("done"),
        },
        {
            id: STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR,
            name: t("error_data"),
        }

    ]
    const renderTab = (type) => {
        return <ListDuplicationContact type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ")}>
        <HeaderDuplicationContact />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}>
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
})
