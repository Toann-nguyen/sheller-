import { Tabs } from "antd";
import classNames from "classnames";
import { DISTRIBUTION_PRODUCTS_TYPE } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HeaderCreateInvitationAgencyDistribution } from "../header-create-invitation-agency";
import { ListItemProducts } from "./list-products/list-item-products";

export const ContentAgencyDistributionContainerStep2 = observer((props: { step: number, setStep: (value: number) => void }) => {
    const [t] = useTranslation('distribution-agency');
    const [activeIndex, setActiveIndex] = useState<DISTRIBUTION_PRODUCTS_TYPE>(DISTRIBUTION_PRODUCTS_TYPE.ITEMS);
    const proposedDistributionCount = 0;
    const dataTab = [
        {
            id: DISTRIBUTION_PRODUCTS_TYPE.ITEMS,
            name: t("items"),
        },
        {
            id: DISTRIBUTION_PRODUCTS_TYPE.PROPOSED_DISTRIBUTION,
            name: t("proposed_distribution") + ` (${proposedDistributionCount})`,
        }
    ]

    const renderTab = (type: DISTRIBUTION_PRODUCTS_TYPE) => {
        return <ListItemProducts type={type} />
    }

    const handleCChangeActiveIndex = (index) => {
        setActiveIndex(index);
    };

    return (
        <div>
            {/* TODO: HEADER INVITATION AGENCY */}
            <HeaderCreateInvitationAgencyDistribution step={props.step} />

            {/* TODO: TAB PHAN PHOI THEO LIST HANG */}
            <div className={classNames("w-full h-full flex flex-col overflow-y-auto")}>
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

        </div >
    )
})