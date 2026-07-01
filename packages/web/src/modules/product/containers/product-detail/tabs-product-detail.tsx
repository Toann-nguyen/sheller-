import { Tabs } from "antd";
import classNames from "classnames";
import { CreateProductSettingPriceProvider, ProductPriceSettingContext, ProductPriceSettingProvider, useProductDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { TabDetailAndTechnique } from "./tab-detail-and-technique";
import { TabPersonalInformation } from "./tab-personal-information";
import { TabProductDetailPrice } from "./tab-product-detail-price";

export const TabsProductDetail = observer(
    () => {
        const { t, } = useTranslation("product", { keyPrefix: "detail" });
        const [activeIndex, setActiveIndex] = useState(0);

        const { getDataDetail } = useProductDetailContext();

        useEffect(() => {
            getDataDetail();
        }, [])

        let dataTab = [
            {
                key: 0,
                icon: <IconBase icon='product_outline' size='20px' />,
                label: t("general_information"),
            },
            // {
            //     key: 1,
            //     icon: <IconBase icon='infor_outline' size='20px' />,
            //     label: t('detail_and_technique'),
            // },
            // {
            //     key: 2,
            //     icon: <IconBase icon='pricing_outline' size='20px' />,
            //     label: t('product_price'),
            // }
        ]

        const renderTab = (index: number) => {
            switch (index) {
                case 0:
                    return <TabPersonalInformation />;
                case 1:
                    return <TabDetailAndTechnique />;
                case 2:
                    return <ProductPriceSettingProvider>
                        <CreateProductSettingPriceProvider>
                            <TabProductDetailPrice context={ProductPriceSettingContext} />
                        </CreateProductSettingPriceProvider>
                    </ProductPriceSettingProvider>



                default:
                    return <TabPersonalInformation />;
            }
        }

        return (
            <div className="">
                <Tabs
                    hideAdd
                    style={{ minHeight: 0 }}
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => {
                        setActiveIndex(Number(index));
                    }}
                    renderTabBar={() =>
                        <div className="flex flex-row items-center border-b border-gray-100">
                            {dataTab.map((item, index) =>
                                <button
                                    key={String(item.key)}
                                    className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                                    onClick={(e) => {
                                        setActiveIndex(item.key)
                                        e.stopPropagation()
                                    }}>
                                    <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-lmd", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                                        <span className="w-full  flex flex-col justify-center">{item.label}</span>
                                    </div>
                                </button>
                            )}
                        </div>
                    }
                    activeKey={String(activeIndex)}
                    moreIcon={false}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane tab={t('list')} key={String(item.key)}>
                            {renderTab(item.key)}

                        </Tabs.TabPane>
                    )}
                </Tabs>

            </div>
        )
    }
)