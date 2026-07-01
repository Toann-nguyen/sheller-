import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { ListInComePlanBill } from './list-income-plan-bill';
import { ListRevenueBillTab } from './list-revenue-bill-tab';
import { PreviewBill } from './preview-bill';
import { ShowDetailSubject } from './show-detail-subject';

export const ListTabInforReconcilation = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const dataTab = [
        {
            id: 1,
            name: t("bill"),
        },
        {
            id: 2,
            name: t("payment_detail"),
        },
        {
            id: 3,
            name: t("income_plan"),
        },
        {
            id: 4,
            name: t("order") + " " + t("contract"),
        },
        {
            id: 5,
            name: t("shipping"),
        },
    ]

    const renderTab = (type) => {
        if (type == 1) {
            return <PreviewBill />
        }
        if (type == 2) {
            return <ListRevenueBillTab />
        }
        if (type == 3) {
            return <ListInComePlanBill />
        }
        if (type == 4) {
            return <ShowDetailSubject />
        }
        if (type == 5) {
            return null
        }
        return <PreviewBill />
    }


    return (
        <div className="w-full flex flex-col h-full ">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 flex-none ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        <div className='h-full overflow-y-auto '>{renderTab(item.id)}</div>

                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    )
})
