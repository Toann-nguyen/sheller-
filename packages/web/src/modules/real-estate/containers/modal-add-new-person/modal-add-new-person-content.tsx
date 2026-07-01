import { Tabs } from "antd";
import classNames from "classnames";
import { StatusAdvance } from 'core-assets';
import { IStaffModel, ProjectRealEstateModelDetail } from "core-model";
import { StaffContext, StaffResponsibleContext, StaffResponsibleProvider } from 'core-modules';
import { observer } from "mobx-react";
import { useCallback, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemStaffResponsible } from "./ietm-staff-responsible";
import { ListUserSelectted } from "./list-user-selectted";
import { DataLocalAddNewPerson } from "./modal-add-new-person";

interface IProps {
  item: ProjectRealEstateModelDetail;
  dataLocal: DataLocalAddNewPerson;
}

export const ModalAddNewPersonContent = observer(({ item, dataLocal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [_, forceUpdate] = useReducer(x => x + 1, 0)
  const [activeIndex, setActiveIndex] = useState<number>(1)

  const dataTab = [
    {
      id: 1,
      name: t("all"),
    },
    {
      id: 2,
      name: t("selected"),
    },
  ]

  const onRefresh = () => {
    forceUpdate()
  }

  const renderTab = (id: number) => {
    switch (id) {
      case 1:
        return <StaffScreen dataLocal={dataLocal} onRefresh={onRefresh} />
      case 2:
        return <ListUserSelectted dataLocal={dataLocal} />
      default:
        return <div>1</div>
    }
  }
  return (
    <div className="flex flex-col w-full h-full ">
      <Tabs
        hideAdd
        tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
        tabBarGutter={0}
        activeKey={String(activeIndex)}
        renderTabBar={(props, DefaultTabBar) => (
          <div
            className='flex flex-row items-center border-b border-gray-100 w-full px-3'>
            <div className='flex flex-row w-full'>
              {dataTab.map((item, index) =>
                <button
                  onClick={() => setActiveIndex(Number(item.id))}
                  key={String(index)}
                  className={classNames('flex flex-row items-center space-x-1 px-3 py-2 border-b ',
                    { " border-blue-600": activeIndex === item.id },
                    { " border-transparent": activeIndex !== item.id }
                  )}>
                  <span className={classNames('font-normal', { "text-blue-600": activeIndex == item.id })}>
                    {item.name} {" "}
                    {item.id === 1 &&
                      <span>({dataLocal.total})</span>
                    }
                    {item.id === 2 &&
                      <span>({dataLocal.user.length})</span>
                    }
                  </span>
                </button>
              )}
            </div>
          </div>
        )
        }
      >
        {dataTab.map((item, index) =>
          <Tabs.TabPane
            key={Number(item.id)}
          >
            {renderTab(item.id)}
          </Tabs.TabPane>
        )}
      </Tabs>
    </div>
  )
})

interface IProps2 {
  dataLocal: DataLocalAddNewPerson
  onRefresh: () => void
}

export const StaffScreen = observer(({ dataLocal, onRefresh }: IProps2) => {
  const [t, i18n, ready] = useTranslation('staff');

  const onGetTotal = useCallback((total: number) => {
    dataLocal.total = total
    onRefresh()
  }, [dataLocal])

  const dataSort = [
    {
      key: '-' + StatusAdvance.created_at,
      label: t('ascName') || ''
    },
    {
      key: '+' + StatusAdvance.created_at,
      label: t('decsName') || ''
    }
  ];
  return (
    <StaffResponsibleProvider onGetTotal={onGetTotal}>
      <BaseList2<IStaffModel, any>
        renderItem={(item, index) => <ItemStaffResponsible dataLocal={dataLocal} item={item} key={index} context={StaffContext} />}
        context={StaffResponsibleContext}
        label={t('staff') || ''}
        dataSort={dataSort}
      />
    </StaffResponsibleProvider>
  );
});
