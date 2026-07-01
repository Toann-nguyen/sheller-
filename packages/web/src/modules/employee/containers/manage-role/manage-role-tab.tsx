import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SettingsMenu } from "./settings-menu";
import { SettingsRole } from "./settings-role";

export const ManageRoleTab = observer(() => {
    const [t, i18n, ready] = useTranslation('manage-role');
    const [indexTab, setActiveIndex] = useState(0);
    return <Tabs
        hideAdd
        tabBarStyle={{ marginBottom: '0' }}
        activeKey={String(indexTab)}
        onChange={(value) => setActiveIndex(Number(value))}
    >
        <Tabs.TabPane
            tab={
                <span className={classNames('font-medium text-llg px-3', { "text-blue-600": indexTab === 0 })}>{t('setting_role')}</span>
            }
            key={0}
        >
            <SettingsRole />
        </Tabs.TabPane>
        <Tabs.TabPane
            tab={
                <span className={classNames('font-medium text-llg px-3', { "text-blue-600": indexTab === 1 })}>{t('setting_menu')}</span>
            }
            key={1}
        >
            <SettingsMenu />
        </Tabs.TabPane>


    </Tabs>
})