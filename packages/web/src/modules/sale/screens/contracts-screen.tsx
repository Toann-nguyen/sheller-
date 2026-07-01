
import { Tabs } from 'antd';
import classNames from 'classnames';
import { CONTRACTS_TYPE } from 'core-model';
import { ManagementContractsProvider, useManagementContractsContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ContractsHeaderContainer } from '../containers/contracts/header-contracts';
import { ListContracts } from '../containers/contracts/list-contracts';
export const ContractScreen = observer(() => {
    return <ManagementContractsProvider>
        <ListData />
    </ManagementContractsProvider>
});

const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('contracts');
    const [activeIndex, setActiveIndex] = useState<number>(0);
    const { isCreateOrUpdate } = useManagementContractsContext()
    const dataTab = [
        {
            id: CONTRACTS_TYPE.ALL,
            name: t("all"),
        },
        {
            id: CONTRACTS_TYPE.BUY,
            name: t("buy"),
        },
        {
            id: CONTRACTS_TYPE.SELL,
            name: t("sell"),
        },
        {
            id: CONTRACTS_TYPE.RULE,
            name: t("rule"),
        },
        {
            id: CONTRACTS_TYPE.ADDENDUM,
            name: t("appendix"),
        },
    ]
    const renderTab = (type) => {
        return <ListContracts type={type} />
    }
    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ContractsHeaderContainer />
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