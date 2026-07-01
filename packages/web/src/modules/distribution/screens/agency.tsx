import { Modal, Tabs } from 'antd';
import classNames from 'classnames';
import { AGENCY_DISTRIBUTION_TYPE } from 'core-model';
import { ManagementAgencyDistributionContextProvider, useManagementAgencyDistributionContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AgencyDistributionHeaderContainer } from '../containers/agency-distribution/agency-distribution-header';
import { ListAgencyDistribution } from '../containers/agency-distribution/list-agency-distribution';

export const AgencyScreen = observer(() => {
    return (
        <ManagementAgencyDistributionContextProvider>
            <ListData />
        </ManagementAgencyDistributionContextProvider>
    )
})

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('distribution-agency');
    const {activeIndex, setActiveIndex} = useManagementAgencyDistributionContext();

    const { } = useManagementAgencyDistributionContext();

    const dataTab = [
        {
            id: AGENCY_DISTRIBUTION_TYPE.PROCESSING,
            name: t("processing"),
        },
        {
            id: AGENCY_DISTRIBUTION_TYPE.CURRENT,
            name: t("agency_current"),
        },
        {
            id: AGENCY_DISTRIBUTION_TYPE.INVITATION,
            name: t("agency_invitation"),
        },
        {
            id: AGENCY_DISTRIBUTION_TYPE.CANCELED,
            name: t("canceled"),
        }

    ]

    const renderTab = (type: AGENCY_DISTRIBUTION_TYPE) => {
        return <ListAgencyDistribution type={type} />
    }

    const handleCChangeActiveIndex = (index) => {
        setActiveIndex(index);
    };
    return (
        <div className={classNames("w-full h-full flex flex-col overflow-y-auto")}>
            <AgencyDistributionHeaderContainer />
            <div className="w-full h-full flex flex-col overflow-y-auto">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
                    onChange={(index) => {
                        handleCChangeActiveIndex(Number(index));
                    }}
                    tabBarGutter={0}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className='flex flex-row items-center space-x-1 px-3'>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            {renderTab(item.id)}
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
        </div>
    );
})
