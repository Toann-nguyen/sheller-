


import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { PRODUCT_QUOTE_SHEET_TYPE } from 'core-model';
import { ManageProductQuoteBillTypesProvider, useManageProductQuoteBillTypesContext } from 'core-modules';
import { useState } from 'react';
import { ListProductQuotingSheet } from '../containers/product-price-quote/list-product-quoting-sheet';
import { ProductQuoteScreenHeader } from '../containers/product-price-quote/quoting-bill-screen-header';

export const ProductQuotingScreen = observer(() => {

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
            id: PRODUCT_QUOTE_SHEET_TYPE.ALL,
            name: t("all"),
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.NEW,
            name: t("create_receipt"),
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.ACCEPTED,
            name: t("approve"),
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.SEND_CUSTOMER,
            name: t("send_to_customer"),
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.COMPLETED,
            name: t("complete"),
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.CANCELED,
            name: t("cancel"),
        }
    ]
    const renderTab = (type) => {
        return <ListProductQuotingSheet type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ProductQuoteScreenHeader />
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