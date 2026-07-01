import { mdiClose } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal, Tabs } from "antd";
import classNames from "classnames";
import { TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, startTransition, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
import { AccountOfContact } from "./account-of-contact";
import { CampaignInteract } from "./campaign-interact";
import { CompanyContact } from "./company-address";
import { ContactQualityRate } from "./contact-quality-rate";
import { FavoriteContact } from "./favorite-contact";
import { InfoEmailPhone } from "./info-address";
import { InfoContact } from "./information";
import { InterestContact } from "./interest-contact";
import { ListAddress } from "./list-address";
import "./modal-detail-contact.css";
import { RelationshipContact } from "./relationship";
import { SocialContact } from "./social-contact";

interface IProps {
    type?: TYPE_CONTACT_SELECT[];
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
    isOpenModal?: boolean;
    setOpenModal?: (value: boolean) => void;
}

export const DetailContactModal = observer(forwardRef(({ type, onSelected, isOpenModal, setOpenModal }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isOpen, setOpen] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<number>(1);
    const { detail } = useContactDetailContext();
    // const [dataTab, setDataTab] = useState<any[]>()
    const dataTab = useRef([
        {
            id: 1,
            name: ('phone_email'),
            disabled: false,
        },
        {
            id: 2,
            name: ('address'),
            disabled: false,
        },
        {
            id: 8,
            name: ('job'),
            disabled: false,
        },
        {
            id: 4,
            name: ('relationship'),
            disabled: false,
        },
        {
            id: 3,
            name: ('interest'),
            disabled: false,
        },
        {
            id: 5,
            name: ('account'),
            disabled: false,
        },
        {
            id: 6,
            name: ('network'),
            disabled: false,
        },
        {
            id: 7,
            name: ('favorites'),
            disabled: false,
        },

        // {
        //     id: 9,
        //     name: ('quality'),
        //     disabled: false,
        // },
        // {
        //     id: 10,
        //     name: ('marketing'),
        //     disabled: false,
        // },
    ])

    useEffect(() => {
        isOpenModal && setOpen(isOpenModal)
    }, [isOpenModal])

    const close = useCallback(() => {
        setOpen(false)
        setOpenModal && setOpenModal(false)
    }, [setOpenModal])

    const open = async () => {
        console.log('type111',type)
        if (type)
            dataTab.current.map(item => {
                item.disabled = true;
                if (type.includes(item.id)) {
                    item.disabled = false;
                }
                return item;
            })
        let firstTab = dataTab.current.find(item => !item.disabled)
        if (firstTab)
            setActiveTab(firstTab?.id)

        setOpen(true)
    }

    useImperativeHandle(ref, () => ({
        close,
        open
    }));

    const renderTab = (id) => {
        switch (id) {
            case 1:
                return <InfoEmailPhone onSelected={onSelected} />
            case 2:
                return <ListAddress onSelected={onSelected} />
            case 3:
                return <InterestContact />
            case 4:
                return <RelationshipContact onSelected={onSelected} />
            case 5:
                return <AccountOfContact />
            case 6:
                return <SocialContact />
            case 7:
                return <FavoriteContact />
            case 8:
                return <CompanyContact onSelected={onSelected} />
            case 9:
                return <ContactQualityRate />
            case 10:
                return <CampaignInteract />

        }
        return <div></div>
    }

    return <Modal open={isOpen}
        footer={null}
        className="detail-contact-modal"
        closable={false}
    >
        <div className="w-[900px] h-[600px] flex flex-col">
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("see_detail")}</span>
                <button onClick={() => close()}>
                    <Icon path={mdiClose} size={"20px"} />
                </button>
            </div>
            <InfoContact contact={detail} />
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
                    {dataTab.current.map((item, index) =>
                        <Tabs.TabPane
                            disabled={item.disabled}
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 h-3 px-2 ',
                                    { "text-blue-600": activeTab === item.id },
                                    { "text-gray-900": activeTab !== item.id },
                                    { "opacity-30": item.disabled },
                                )}>
                                    <span className='font-normal text-lmd'>{t(item.name)}</span>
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

