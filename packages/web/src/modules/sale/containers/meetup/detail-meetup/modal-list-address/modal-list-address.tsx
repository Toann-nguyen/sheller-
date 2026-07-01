import { Tabs } from "antd";
import classNames from "classnames";
import { TypeAddressMeetup } from "core-model";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { ListAddressMeetup } from "./list-address-meetup";
import "./modal-list-address.css";
interface IProps {
    onCloseModal: (v: boolean) => void;
    setVisible: (v: boolean) => void;
    lead_id?: number;
    customer_id?: number;
}

export const ModalListAddress = observer(({ onCloseModal, setVisible, lead_id, customer_id, }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const dataTab = [
        {
            id: TypeAddressMeetup.COFFEE_RESTAURANT,
            name: t("coffee_restaurant"),
        },
        {
            id: TypeAddressMeetup.HOME,
            name: t("home") + " / " + t("office") + " +",
        }
    ]
    const renderTab = (type) => {
        return <ListAddressMeetup
            type={type}
            lead_id={lead_id}
            customer_id={customer_id}
            onCloseModal={onCloseModal}
            setVisible={setVisible} />
    }

    return <div className="w-full h-[650px] bg-white">
        <div className=" flex flex-row justify-between p-4 border-b">
            <span className=" text-llg font-medium">{t("address_other")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon="close-outline" /> </button>

        </div>
        <div className="w-full flex flex-col h-[540px] " style={{ minHeight: 0 }}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}>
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
        <div className=" bg-white py-2 px-3 border-y bottom-0 absolute right-0 flex flex-row justify-end w-full">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("close")!}
                size="xs"
                template="ActionBlue"
                iconLeft="close-outline" />
        </div>
    </div>
})