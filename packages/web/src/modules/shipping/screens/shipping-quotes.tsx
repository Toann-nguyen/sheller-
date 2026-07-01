import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { QUOTING_TYPE } from 'core-model';
import { ManagementShippingQuotesProvider, useManagementShippingQuotesContext } from 'core-modules';
import { useState } from 'react';
import { ListShippingQuotes } from '../containers/shipping-quote/list-shiping-quote';
import { ManageShippingQuotesHeader } from '../containers/shipping-quote/manage-shipping-quote-header';

export const ShippingQoutesScreen = observer(() => {

    return (
        <ManagementShippingQuotesProvider>
            <ListData />
        </ManagementShippingQuotesProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementShippingQuotesContext()
    const dataTab = [
        {
            id: QUOTING_TYPE.NOT_QUOTE,
            name: t("not_quote"),
        },
        {
            id: QUOTING_TYPE.HAS_QUOTE,
            name: t("has_quote"),
        },
        {
            id: QUOTING_TYPE.ALL,
            name: t("all"),
        }
    ]

    return <div className={classNames("w-full h-full flex flex-col")}>
        <ManageShippingQuotesHeader />
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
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
                        {activeIndex === index && <ListShippingQuotes type={item.id} />}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})