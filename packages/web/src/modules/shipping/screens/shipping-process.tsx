import { Tabs } from 'antd';
import classNames from 'classnames';
import { SHIPPING_PROCESSING_TYPE } from 'core-model';
import { ManagementShippingProcessProvider, useManagementShippingProcessContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ListShippingProcessScreen } from '../containers/shipping-process/list-shipping-process-screen';
import { ManageShippingProcessHeader } from '../containers/shipping-process/manage-shipping-process-header';

export const ShippingProcessScreen = observer(() => {

    return (
        <ManagementShippingProcessProvider>
            <ListData />
        </ManagementShippingProcessProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    // const [dataTab, setDataTab] = useState<SystemShippingStatus[]>()
    const { isCreateOrUpdate } = useManagementShippingProcessContext()

    // useMemo(async () => {
    //     let resApi = await AddvanceSettingAPI.listTrackingCodeStatus()
    //     if (resApi.Status) {
    //         setDataTab(resApi.Data.data)
    //     }
    // }, [])


    const dataTab = [
        {
            id: SHIPPING_PROCESSING_TYPE.ALL,
            name: t("all"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.WAITING_PICK,
            name: t("wait_pick_cargo"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING,
            name: t("had_bill_of_lading"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.SHIPPING,
            name: t("Shipping"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER,
            name: t("ship_to_customer"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.ERROR,
            name: t("error"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED,
            name: t("shipped"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.OUT_OF_DATE,
            name: t("over_date"),
        },
        {
            id: SHIPPING_PROCESSING_TYPE.ROLLBACK,
            name: t("roll_back"),
        },
    ]
    const renderTab = (type) => {
        return <ListShippingProcessScreen type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col")}>
        <ManageShippingProcessHeader />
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
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})