import { Dropdown, Tabs } from "antd";
import classNames from "classnames";
import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { RollbackCodeRFID } from "src/modules/warehouse/components/rfid/rollback-rfid/rollback-code-rfid";
import { RollbackFooterRFID } from "src/modules/warehouse/components/rfid/rollback-rfid/rollback-footer-rfid";
import { RollbackHeaderRFID } from "src/modules/warehouse/components/rfid/rollback-rfid/rollback-header-rfid";
import { RollbackOptionRFID } from "src/modules/warehouse/components/rfid/rollback-rfid/rollback-option";
import { RollbackUploadFileRFID } from "src/modules/warehouse/components/rfid/rollback-rfid/rollback-upload-file";
import { RollbackInformationRFID } from "../../../components/rfid/rollback-rfid/rollback-information";
import { RollbackListTagRFIDStep1 } from "./rollback-list-tag-rfid-step-1";
import { RollbackListTagRFIDStep2 } from "./rollback-list-tag-rfid-step-2";


export const RollbackRFIDContainer = observer(() => {
    const { data } = useRollbackRFIDContext();
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const dataTab = [
        {
            id: 0,
            name: t("tag_id"),
        },
        {
            id: 1,
            name: t("document"),
        },
    ]

    const dataDropdown = [
        { key: 0, label: t("very_good_and_revoke") },
        { key: 1, label: t("check_revoke") },
        { key: 2, label: t("bad") },
    ]

    const onChangeOption = (key) => {
        let value = dataDropdown.find(item => String(item.key) === String(key));
        if (value?.key === 0) {
            data.dataTags = data.dataTags?.map(item => {
                return {
                    ...item,
                    is_revoke: 1,
                    quality: value.label,
                }
            });
        }
        if (value?.key === 1) {
            data.dataTags = data.dataTags?.map(item => {
                return {
                    ...item,
                    is_revoke: 1,
                }
            });
        }
        if (value?.key === 2) {
            data.dataTags = data.dataTags?.map(item => {
                return {
                    ...item,
                    quality: value.label,
                }
            });
        }
    }

    return <div className="flex flex-col">
        <RollbackHeaderRFID />
        <RollbackCodeRFID />
        <div className="flex flex-row gap-x-10">
            <RollbackInformationRFID />
            <RollbackOptionRFID />
        </div>
        <Tabs
            hideAdd
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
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
                    {data.step === 2 &&
                        <Dropdown
                            menu={{
                                items: dataDropdown,
                                onClick: ({ key }) => { onChangeOption(key) }
                            }}
                        >
                            <button className="mr-3">
                                <span className="text-blue-400 underline">{t("select_quanlity")}</span>
                            </button>
                        </Dropdown>
                    }
                </div>
            }
        >
            <Tabs.TabPane
                key={String(0)}
            >
                {data.step === 1 &&
                    <RollbackListTagRFIDStep1 />
                }
                {data.step === 2 &&
                    <RollbackListTagRFIDStep2 />
                }

            </Tabs.TabPane>
            <Tabs.TabPane
                key={String(1)}
            >
                <RollbackUploadFileRFID />
            </Tabs.TabPane>
        </Tabs>
        <RollbackFooterRFID />
    </div>
})