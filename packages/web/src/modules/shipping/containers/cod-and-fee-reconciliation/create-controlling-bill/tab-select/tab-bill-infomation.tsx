import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListBillOfLading } from "./list-bill-of-lading";
import { UploadDocuments } from "./upload-documents";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const TabSelectOptionToDoing = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data } = useCreateControllingBillsContext();
    const [view, setView] = useState(false)

    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        {
            key: 1,
            label: t("list_bill_of_lading"),
        },
        {
            key: 2,
            label: t('document'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListBillOfLading checkValidateCallBack={props.checkValidateCallBack} />
            case 2:
                return <UploadDocuments />
            default:
                return null;
        }
    };

    useLayoutEffect(() => {
        setView(data.isShowOrderTreeView)
    }, [data.isShowOrderTreeView])

    return (
        <div className="min-h-[200px]">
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
                        <div className="flex flex-row items-center space-x-2">
                            <span>{t("reveal")}:</span>
                            <button onClick={() => {
                                data.isShowOrderTreeView = true;
                            }}>
                                {view === true ?
                                    <IconBase icon="bills" size={28} color={Colors.blue[600]} />
                                    :
                                    <IconBase icon="bill-outline" size={28} color={Colors.gray[700]} />
                                }

                            </button>
                            <button onClick={() => {
                                data.isShowOrderTreeView = false;
                            }}>
                                {view === false ?
                                    <IconBase icon="product" size={28} color={Colors.blue[600]} />
                                    :
                                    <IconBase icon="product-outline" size={28} color={Colors.gray[700]} />
                                }

                            </button>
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