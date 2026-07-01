import { Tabs } from "antd";
import classNames from "classnames";
import { useSaleOrdersContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TabExpenditureBillOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/tab-expenditure-bill-order-detail";
import { TabPaymentHistoryOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/tab-payment-history-order-detail";
import { TabRevenueBillOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/tab-revenue-bill-order-detail";
import { TabRevenuePlanDetailOrder } from "src/modules/sale/components/orders-detail/payment-order-detail/tab-revenue-plan-detail-order";
import { TabVatBillOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/tab-vat-bill-order-detail";
import { CollapseExtend, IconBase } from "web-components";



export const PaymentPlanTabOrderDetail = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [activeIndex, setActiveIndex] = useState(0);
  const { itemView, isShowContent, handleToggleStateContent } = useSaleOrdersContext()

  let dataTab = [
    {
      key: 0,
      label: t("revenue_plan"),
    },
    {
      key: 1,
      label: t('revenue_bill'),
    },
    {
      key: 2,
      label: t('expenditure_bill'),
    },
    {
      key: 3,
      label: t('vat_bill'),
    },
    {
      key: 4,
      label: t('payment_history'),
    },
  ]

  const renderTab = (index: number) => {
    switch (index) {
      case 0:
        return <TabRevenuePlanDetailOrder />
      case 1:
        return <TabRevenueBillOrderDetail />
      case 2:
        return <TabExpenditureBillOrderDetail />
      case 3:
        return <TabVatBillOrderDetail />
      case 4:
        return <TabPaymentHistoryOrderDetail />
      default:
        return <TabRevenuePlanDetailOrder />
    }
  }

  return (
    <div className="w-full text-lmd text-gray-700">
      <div className="flex items-center justify-between font-medium w-full px-3 py-1 border-b border-gray-100">
        <span>{t('payment_plans')}</span>
        <button
          onClick={() => handleToggleStateContent('payment_plan')}
          className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-100 hover:text-green-400">
          {isShowContent('payment_plan') && <IconBase icon="arrowdown" size={16} color={"currentColor"} />}
          {!isShowContent('payment_plan') && <IconBase icon="arrowright" size={16} color={"currentColor"} />}
        </button>
      </div>
      <CollapseExtend isOpen={(isShowContent('payment_plan'))}>
        <div className="h-full w-full">
          <Tabs
            hideAdd
            style={{ minHeight: 0 }}
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
            onChange={(index) => {
              setActiveIndex(Number(index));
            }}
            renderTabBar={() =>
              <div className="flex flex-row items-center border-b border-gray-100">
                {dataTab.map((item, index) =>
                  <button
                    key={String(item.key)}
                    className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                    onClick={(e) => {
                      setActiveIndex(item.key)
                      e.stopPropagation()
                    }}>
                    <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-lmd", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                      <span className="w-full  flex flex-col justify-center">{item.label}</span>
                    </div>
                  </button>
                )}
              </div>
            }
            activeKey={String(activeIndex)}
            moreIcon={false}
          >
            {dataTab.map((item, index) =>
              <Tabs.TabPane tab={t('list')} key={String(item.key)}>
                {renderTab(item.key)}

              </Tabs.TabPane>
            )}
          </Tabs>
        </div>
      </CollapseExtend>
    </div>
  )
})

