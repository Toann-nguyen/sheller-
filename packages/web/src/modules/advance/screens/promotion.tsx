import { Tabs } from "antd";
import classNames from "classnames";
import { PROMOTION_TYPE } from "core-model";
import { ManagementPromotionProvider, useManagementPromotionContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListPromotionContainer } from "../containers/promotion/list-promotion";
import { PromotionHeaderContainer } from "../containers/promotion/promotion-header";

export const PromotionScreen = observer(() => {
  return <ManagementPromotionProvider>
    <ListData />
  </ManagementPromotionProvider>
})
export const ListData = observer(() => {
  const [t] = useTranslation('promotion');
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const { isCreateOrUpdate } = useManagementPromotionContext()
  const dataTab = [
    {
      id: PROMOTION_TYPE.ALL,
      name: t("all"),
    },
    {
      id: PROMOTION_TYPE.DISCOUNT,
      name: t("%"),
    },
    {
      id: PROMOTION_TYPE.DONATE_PRODUCT,
      name: t("donate_product"),
    },

  ]
  const renderTab = (type) => {
    return <ListPromotionContainer type={type} />
  }

  return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
    <PromotionHeaderContainer />
    <div className="w-full h-full flex flex-col min-h-0">
      <Tabs
        hideAdd
        tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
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
})
