import { Tabs } from "antd";
import classNames from "classnames";
import { CONTRACT_TEMPLATE_TYPE } from "core-model";
import { ManagementContractTemplateProvider, useManagementContractTemplateContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { HeaderContractTemplate } from "../containers/contract-template/header-contract-template";
import { ListContractTemplate } from "../containers/contract-template/list-contract-template";
export const ContractTemplateScreen = observer(() => {
    return <ManagementContractTemplateProvider>
        <ContactTemplate />
    </ManagementContractTemplateProvider>
})
export const ContactTemplate = observer(() => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { setCreateOrUpdate, isCreateOrUpdate, itemUpdate } = useManagementContractTemplateContext();
    const dataTab = [
        {
            id: CONTRACT_TEMPLATE_TYPE.ALL,
            name: t("all"),
        },
        {
            id: CONTRACT_TEMPLATE_TYPE.BUY,
            name: t('buy'),
        },
        {
            id: CONTRACT_TEMPLATE_TYPE.SELL,
            name: t('sell'),
        },
        {
            id: CONTRACT_TEMPLATE_TYPE.RULE,
            name: t('rule'),
        },
        {
            id: CONTRACT_TEMPLATE_TYPE.ADDENDUM,
            name: t('addendum_contract'),
        },
        {
            id: CONTRACT_TEMPLATE_TYPE.OTHER,
            name: t('other'),
        }
    ]

    const renderTab = (key) => {
        return <ListContractTemplate type={key} />
    }

    return (
        <div className={classNames("w-full h-full flex flex-col")}>
            {isCreateOrUpdate && <HeaderContractTemplate />}
            {!isCreateOrUpdate && <div className="w-full h-full flex flex-col">
                <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
                    <span className="text-lg font-medium">{t("title")}</span>
                    <div className="flex flex-row items-center space-x-3 justify-center">
                        <ButtonBase
                            iconLeft='add-outline'
                            label={t('add_new') || ''}
                            template='ActionBlueOutline'
                            size='xs'
                            onClick={() => { setCreateOrUpdate(true) }}
                        />
                    </div>
                </div>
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
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            {renderTab(item.id)}
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>}
        </div >
    );
})