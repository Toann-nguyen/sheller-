import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabsContentDetailRoomCategories } from "src/modules/real-estate/containers/modal-create-room/step-1/tabs-content-detail-room-categories";

interface IProps {
  dataClassTypeModel?: any;
}

export const ContentBottomModalCreateRoom = observer(({ dataClassTypeModel }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [tabActive, setTabActive] = useState(1);

  return (
    <div>
      <span className="px-4 text-llg font-medium text-blue-600">{t('furniture_and_room_configuration')}</span>
      <Tabs
        hideAdd
        tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
        onChange={(index) => setTabActive(Number(index))}
        tabBarGutter={0}
        activeKey={String(tabActive)}
      >
        {dataClassTypeModel?.propRoomTypes?.map((item, index) =>
          <Tabs.TabPane
            tab={
              <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
              </div>
            }
            key={String(item.id)}
          >
            <div className="flex flex-col h-full w-full">
              {<TabsContentDetailRoomCategories
                roomTypeIndex={item.id}
                dataClasses={dataClassTypeModel?.propRoomClasses}
              />}
            </div>
          </Tabs.TabPane>
        )}
      </Tabs>
    </div>
  )
})
