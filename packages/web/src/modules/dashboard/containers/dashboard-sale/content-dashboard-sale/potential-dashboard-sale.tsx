import { Tabs } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListContact } from "./potential/list-contact";
import { ListCustomer } from "./potential/list-customer";
import { PotentialContactCustomerModal } from "./potential/modal-potential/potential-contact-customer-modal";


export const PotentialDashboardSale = observer(() => {
    const [t,] = useTranslation("dashboard", { keyPrefix: "potential" });
    const [activeIndex, setActiveIndex] = useState<number>(1)
    let modalRef = useRef<any>(null)
    const dataTab = [
        {
            id: 1,
            name: t('contact'),
        },
        {
            id: 2,
            name: t("customer"),
        },
    ]

    const renderTab = (key: number) => {
        return <div className="h-[400px]">
            {key === 1 &&
                <ListContact />
            }
            {key === 2 &&
                <ListCustomer />
            }
        </div>
    }
    return <div className="w-full flex flex-col border rounded">
        <div className="h-11 px-3 items-center flex flex-row border-b justify-between w-full">
            <span className="font-medium text-llg">{t("title")}</span>
            <div className="flex flex-row items-center space-x-2">
                <span className="text-blue-400">{t("view_detail")}</span>
                <button onClick={() => modalRef.current.open()}>
                    <IconBase icon="settings-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
        </div>
        <div className="min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === item.id })}>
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
        <PotentialContactCustomerModal ref={modalRef} />
    </div>
})