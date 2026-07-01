import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ContactPointInCompany } from "./contact-point-in-company";
import { ContractInCompany } from "./contract-in-company";
import { ListBankingInCompany } from "./list-banking-in-company";
import { ListBusinessInCompany } from "./list-business-company";
import { OrderInCompany } from "./order-in-company";
import { ProfileCompany } from "./profile-company";
import { QuotationInCompany } from "./quotation-in-company.tsx/quotation-in-company";
import { TransactionInCompany } from "./transaction-in-company";

export const TabConentCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: 0,
            name: t('order'),
        },
        {
            id: 1,
            name: t("contract"),
        },
        {
            id: 2,
            name: t("quotation"),
        },
        {
            id: 3,
            name: t("transaction"),
        },
        {
            id: 4,
            name: t("profile_company"),
        },
        {
            id: 5,
            name: t("business"),
        },
        {
            id: 6,
            name: t("backing_account"),

        },
        {
            id: 7,
            name: t("contact_point"),
        },
    ]

    const renderTabContent = (id) => {
        switch (id) {
            case 0:
                return <OrderInCompany />
            case 1:
                return <ContractInCompany />
            case 2:
                return <QuotationInCompany />
            case 3:
                return <TransactionInCompany />
            case 4:
                return <ProfileCompany />
            case 5:
                return <ListBusinessInCompany />
            case 6:
                return <ListBankingInCompany />
            case 7:
                return <ContactPointInCompany />
            default:
                return <div></div>
        }
    }

    return <div className="w-full h-full flex flex-col min-h-0 mt-4">
        <Tabs
            hideAdd
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 40 }}
            onChange={(index) => setActiveIndex(Number(index))}
            tabBarGutter={0}
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-3 ', { "border-b-1 rounded border-blue-600": activeIndex === item.id })}>
                            <span className={classNames('font-medium text-llg', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                        </div>
                    }
                    key={String(item.id)}
                >
                    {renderTabContent(item.id)}
                </Tabs.TabPane>
            )}
        </Tabs>
    </div>
});