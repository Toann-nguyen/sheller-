import { Tabs } from "antd";
import classNames from "classnames";
import { useCreatePackingWarehousesContext } from "core-modules";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useCallback, useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListPackingWithType } from "./list-tab/list-packing-with-type";
import { UploadDocuments } from "./upload-documents";

let validateCallBack = async () => {
    return true
}
interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}

export const TabListingPacking = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreatePackingWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [indexTab, setActiveIndex] = useState(1)
    const dataTab = [
        {
            key: 1,
            label: t('list_products'),
        },

        {
            key: 2,
            label: t('documents'),
        },
    ]

    const setValidateCallBack = useCallback((value) => {
        validateCallBack = value;
    }, []);

    const checkList = async () => {
        if (await validateCallBack()) {
            return true;
        }
        return false;
    }

    const checkAll = async () => {
        let check1 = await checkList();
        if (check1) {
            return true
        }
        return false
    }

    useEffect(() => {
        if (checkValidateCallBack) {
            checkValidateCallBack(checkAll);
        }
        return () => {
            if (checkValidateCallBack)
                checkValidateCallBack(async () => { return true });
        }
    }, [checkValidateCallBack])

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <ListPackingWithType checkValidateCallBack={setValidateCallBack} />
            case 2:
                return <UploadDocuments />
            default:
                return null;
        }
    };
    return (
        <div className="min-h-[200px]" onClick={(e) => e.stopPropagation()}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0' }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
                tabBarGutter={0}
                renderTabBar={() =>
                    <div className="flex flex-row justify-between px-3 py-1 text-gray-500">
                        <div className="flex flex-row">
                            {dataTab.map((item, index) =>
                                <button
                                    key={index}
                                    className={classNames("px-3", { "border-b-2 border-blue-600": item.key === indexTab })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab })} >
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
                                forceUpdate();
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
                                forceUpdate();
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