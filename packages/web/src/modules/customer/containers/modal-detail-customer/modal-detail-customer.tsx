import { mdiClose } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal, Tabs } from "antd";
import classNames from "classnames";
import { CustomerModel } from "core-model";
import { observer } from "mobx-react";
import { forwardRef, startTransition, useCallback, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { AccountOfCustomer } from "./account-of-customer";
import { CampaignInteract } from "./campaign-interact";
import { CompanyCustomer } from "./company-address";
import { ContactQualityRate } from "./contact-quality-rate";
import { FavoriteCustomer } from "./favorite-customer";
import { InfoAddress } from "./info-address";
import { InfoCustomer } from "./information";
import { InterestCustomer } from "./interest-customer";
import "./modal-detail-customer.css";
import { RelationshipCustomer } from "./relationship";
import { SocialCustomer } from "./social-customer";
interface IProps {
    customer?: CustomerModel;
}

export const DetailCustomerModal = observer(forwardRef(({ customer }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isOpen, setOpen] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<number>(1);
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(async () => {

        setOpen(true)
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))
    const dataTab = [
        {
            id: 1,
            name: t('information'),
        },
        {
            id: 2,
            name: t('interest'),
        },
        {
            id: 3,
            name: t('relationship'),
        },
        {
            id: 7,
            name: t('account'),
        },
        {
            id: 8,
            name: t('network'),
        },
        {
            id: 9,
            name: t('favorites'),
        },
        {
            id: 4,
            name: t('job'),
        },
        {
            id: 5,
            name: t('quality'),
        },
        {
            id: 6,
            name: t('marketing'),
        },
    ]

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <InfoAddress customer={customer} />
            case 2:
                return <InterestCustomer customer={customer} />
            case 3:
                return <RelationshipCustomer customer={customer} />
            case 4:
                return <CompanyCustomer customer={customer} />
            case 5:
                return <ContactQualityRate />
            case 6:
                return <CampaignInteract />
            case 7:
                return <AccountOfCustomer customer={customer} />
            case 8:
                return <SocialCustomer customer={customer} />
            case 9:
                return <FavoriteCustomer customer={customer} />
        }
        return <div></div>
    }


    return <Modal open={isOpen}
        footer={null}
        className="detail-customer-modal"
        closable={false}
    >
        <div className="w-[900px] h-[600px] flex flex-col">
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title_customer")}</span>
                <button onClick={() => close()}>
                    <Icon path={mdiClose} size={"20px"} />
                </button>
            </div>
            <InfoCustomer customer={customer} />
            <div className="w-full h-full flex flex-col min-h-0 overflow-hidden">
                <Tabs
                    tabBarGutter={0}
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingBottom: 0, height: 28 }}
                    activeKey={String(activeTab)}
                    onChange={(activeKey) => {
                        startTransition(() => {
                            setActiveTab(Number(activeKey))
                        })
                    }}
                    className="tabsContainerDefault"
                    style={{ minHeight: 0, width: '100%' }}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 h-3 px-3 ',
                                    { "text-blue-600": activeTab === item.id },
                                    { "text-gray-900": activeTab !== item.id }
                                )}>
                                    <span className='font-normal text-lmd'>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            <div className="flex flex-col h-full overflow-y-auto" style={{ minHeight: 0 }}>
                                {renderTab(item.id)}
                            </div>
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
            <div className="flex flex-row justify-end p-3 py-2 border-t">
                <ButtonBase
                    onClick={close}
                    template="ActionBlue"
                    label={t("close")!}
                    size="xs"
                />
            </div>
        </div>
    </Modal >
}))

