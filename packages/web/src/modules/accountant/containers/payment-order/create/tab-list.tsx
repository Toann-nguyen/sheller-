import { Tabs } from "antd";
import classNames from "classnames";
import { useCreatePaymentOrderBillContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BilRelativeContent } from "./tab/bill-relative-content";
import { UploadDocuments } from "./tab/upload-documents";

interface IProps {
}

export const TabListContent = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order');
    const { data } = useCreatePaymentOrderBillContext()
    const [indexTab, setActiveIndex] = useState(1)

    const dataTab = [
        {
            key: 1,
            label: t("content"),
        },
        {
            key: 2,
            label: t('attached_documents'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <BilRelativeContent />
            case 2:
                return <UploadDocuments />
            default:
                return null;
        }
    };

    return (
        <div className="min-h-[200px]" >
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row justify-between items-center pr-3 border-b text-gray-500">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames("px-3 pb-3 pt-2.5", { "border-b border-blue-600": item.key === indexTab })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab }, { "text-gray-700": item.key !== indexTab })} >
                                        {item.label}
                                    </span>
                                </button>
                            )}
                        </div>
                    </div>
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        key={String(item.key)}
                    >
                        {renderTab(item.key)}
                    </Tabs.TabPane>
                )
                }
            </Tabs >
        </div >
    );
})