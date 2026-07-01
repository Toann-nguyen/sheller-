import { Tabs } from "antd";
import classNames from "classnames";
import { useCreateExportWarehousesContext } from "core-modules";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListExport } from "./create-bill/list-item-export/list-export";
import { UploadDocuments } from "./create-bill/upload-documents";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const TabExportWarehouse = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();

    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        {
            key: 1,
            label: t("product_and_order"),
        },
        {
            key: 2,
            label: t('tab_recive'),
        },
        {
            key: 3,
            label: t('payment'),
        },
        {
            key: 4,
            label: t('documents'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListExport checkValidateCallBack={props.checkValidateCallBack} />
            case 2:
                return;
            case 3:
                return;
            case 4:
                return <UploadDocuments />
            default:
                return null;
        }
    };
    console.log('data', data.isShowOrder)
    return (
        <div className="min-h-[200px]" onClick={() => {
            window.eventEmiter.emit('hide_menu');
        }}>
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
                                runInAction(() => {
                                    data.isShowOrder = true;
                                })
                            }}>
                                {data.isShowOrder === true ?
                                    <IconBase icon="bills" size={28} color={Colors.blue[600]} />
                                    :
                                    <IconBase icon="bill-outline" size={28} color={Colors.gray[700]} />
                                }

                            </button>
                            <button onClick={() => {
                                runInAction(() => {
                                    data.isShowOrder = false;
                                })
                            }}>
                                {data.isShowOrder === false ?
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