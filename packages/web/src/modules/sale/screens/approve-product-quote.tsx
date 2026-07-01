


import { Tabs } from 'antd';
import classNames from 'classnames';
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE } from 'core-model';
import { ManageProductQuoteBillTypesProvider, useManageProductQuoteBillTypesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ApproveQuoteScreenHeader } from '../containers/approve-product-quote/appove-quote-screen-header';
import { ListApproveProductQuote } from '../containers/approve-product-quote/list-product-quoting-sheet';

export const ApproveProductQuote = observer(() => {

    return (
        <ManageProductQuoteBillTypesProvider>
            <ListData />
        </ManageProductQuoteBillTypesProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation("product_price_quote");
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManageProductQuoteBillTypesContext()
    const dataTab = [
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.ALL,
            name: t("all"),
        },
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE,
            name: t("wating_for_approval"),
        },
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED,
            name: t("approved"),
        },
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT,
            name: t("refuse"),
        },
    ]
    const renderTab = (type) => {
        return <ListApproveProductQuote type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ApproveQuoteScreenHeader />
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