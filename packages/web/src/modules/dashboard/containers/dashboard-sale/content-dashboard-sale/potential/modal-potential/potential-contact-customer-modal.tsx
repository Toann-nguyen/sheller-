import { Modal, Tabs } from "antd";
import classNames from "classnames";
import { useDashboardSaleContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ListTrackerlDashboardSale } from "./list-tracker";
import "./potential-contact-customer-modal.css";
interface IProps {
}
export const PotentialContactCustomerModal = observer(forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = useState<boolean>(false);
    const [t,] = useTranslation("dashboard", { keyPrefix: "potential" });
    const [activeIndex, setActiveIndex] = useState<number>(1);
    const [viewType, setViewType] = useState<"full" | "hide">("hide");
    const childRef = useRef<any>(null);
    const { getLevelPotentialLead, getLevelPotentialCustomer } = useDashboardSaleContext();
    const open = () => {
        setOpen(true);
    }
    const close = () => {
        setOpen(false);
    }

    useImperativeHandle(ref, () => ({
        open,
        close,
    }));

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
                <ListTrackerlDashboardSale viewType={viewType}
                    ref={childRef}
                />
            }
            {key === 2 &&
                <ListTrackerlDashboardSale
                    type="customer"
                    viewType={viewType}
                    ref={childRef}
                />
            }
        </div>
    }

    const onConfirm = async () => {
        if (childRef.current) {
            showLoading();
            let res = await childRef.current.onConfirm()
            hideLoading();
            if (res.Status) {
                getLevelPotentialLead();
                getLevelPotentialCustomer();
                close();
            } else {
                Toast(res.Message, "error");
            }
        }
    }

    return <Modal
        open={isOpen}
        className="potential-contact-customer-modal"
        footer={null}
        closable={false}
    >
        <div className="w-full flex flex-col border rounded">
            <div className="h-11 px-3 items-center flex flex-row border-b justify-between w-full">
                <span className="font-medium text-llg">{t("setting")}</span>
                <button onClick={() => close()}>
                    <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
            <div>
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setActiveIndex(Number(index))}
                    tabBarGutter={0}
                    renderTabBar={(props, DefaultTabBar) =>
                        <div className="relative flex flex-row items-center">
                            <DefaultTabBar {...props} style={{ width: "100%", height: 28 }} />
                            <div className=" absolute right-3 top-1 flex flex-row space-x-2">
                                <span>{t("show")}:</span>
                                <button onClick={() => setViewType(viewType === 'full' ? "hide" : "full")}>
                                    <span className="text-blue-400">{viewType === "full" ? t("hide") : t('full')}</span>
                                </button>
                            </div>
                        </div>
                    }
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
            <div className="flex flex-row h-[52px] px-3 border-t items-center justify-end space-x-2">
                <ButtonBase template="ActionBgNone" size="xs"
                    label={t('cancel')!}
                    onClick={close}
                />
                <ButtonBase template="ActionBlue" size="xs"
                    iconLeft="complete"
                    label={t('confirm')!}
                    onClick={onConfirm}
                />
            </div>
        </div>
    </Modal>
}));