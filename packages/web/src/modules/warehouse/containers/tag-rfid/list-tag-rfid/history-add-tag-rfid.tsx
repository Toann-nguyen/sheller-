import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { RFIDListHistory } from "./history-add-tag/list-rfid-history";
interface IProps {
    close: () => void;
}
export const HistoryAddTagRFID = observer(({ close }: IProps) => {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [t] = useTranslation("tag-rfid", { keyPrefix: "history_add_tag" });
    const dataTab = [
        {
            id: 0,
            name: t("all"),
        },
        {
            id: 1,
            name: t("new"),
        },
        {
            id: 2,
            name: t("check"),
        },
        {
            id: 3,
            name: t("done"),
        },
        {
            id: 4,
            name: t("cancel"),
        },

    ]

    const renderTab = (index) => {
        return <RFIDListHistory type={index} close={close} />
    }

    return <div className="flex flex-col w-full h-[600px] rounded">
        <div className="flex flex-row h-[52px] px-3 w-full items-center justify-between border-b">
            <span>{t("name")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={16} />
            </button>
        </div>
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
                renderTabBar={({ onTabClick }) =>
                    <div className="flex flex-row items-start justify-between border-b">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button onClick={(e) => onTabClick(String(item.id), e)}
                                    className={classNames('flex flex-row items-center space-x-1 px-3 border-b ',
                                        { " border-blue-600": activeIndex === index },
                                        { " border-transparent": activeIndex !== index }
                                    )}>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </button>
                            )}
                        </div>

                    </div>
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
        <div className="border-t h-[52px] flex flex-row items-center justify-end px-3">
            <ButtonBase onClick={close}
                iconLeft="close-outline" label={t("close")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})