import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementPropsPropertiesProvider, useManagementPropsPropertiesContext } from "core-modules";
import { PROPS_PROPERTIES_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { PropsPropertiesHeader } from "src/modules/real-estate/components/props-properties/header";
import { ListPropertiesContainer } from "src/modules/real-estate/containers/props-properties/list-properties-container";
interface IProps {
}

export const PropertiesScreen = observer(() => {
  return <ManagementPropsPropertiesProvider>
    <PropertiesContainer />
  </ManagementPropsPropertiesProvider>
})
export const PropertiesContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { tabActive, setTabActive } = useManagementPropsPropertiesContext();
  const dataTab = [
    {
      id: PROPS_PROPERTIES_SCREEN.NEW,
      name: t("new"),
    },
    {
      id: PROPS_PROPERTIES_SCREEN.SURVEY,
      name: t("survey"),
    },
    {
      id: PROPS_PROPERTIES_SCREEN.WAIT_FOR_APPROVAL,
      name: t("wait_for_approval"),
    },
    {
      id: PROPS_PROPERTIES_SCREEN.SIGN_CONTRACT,
      name: t("sign_the_contract"),
    },
    {
      id: PROPS_PROPERTIES_SCREEN.EXPLOIT,
      name: t("exploit"),
    },
    {
      id: PROPS_PROPERTIES_SCREEN.ALL,
      name: t("all"),
    },
  ]

  const renderTab = (key) => {
    switch (key) {
      case PROPS_PROPERTIES_SCREEN.ALL:
        return tabActive == key && <ListPropertiesContainer tab={key} />
      case PROPS_PROPERTIES_SCREEN.ALL:
        return tabActive == key && <ListPropertiesContainer tab={key} />
      default:
        return <ListPropertiesContainer tab={key} />
    }
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <PropsPropertiesHeader />
      <div style={{ minHeight: 0 }} className="w-full h-full flex flex-col">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
          onChange={(index) => setTabActive(Number(index) as PROPS_PROPERTIES_SCREEN)}
          tabBarGutter={0}
          activeKey={String(tabActive)}
          className="h-full"
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                  <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name} (339)</span>
                </div>
              }
              key={String(item.id)}
            >
              {renderTab(item.id)}
            </Tabs.TabPane>
          )}
        </Tabs>
      </div>
    </div>
  );
})
