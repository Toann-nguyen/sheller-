import { mdiReload } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { usePosManagementContext, usePOSOrderContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ModalSelectPayment } from "./modal-select-payment/modal-select-payment";

export const PaymentMethod = observer(() => {
    const { data } = usePOSOrderContext();
    const { data: dataManage, } = usePosManagementContext();
    const { t, i18n, ready } = useTranslation("pos");
    const { cacheStore } = useCoreStores();
    const paymentRef = useRef<any>(null);

    const onOpenModal = () => {
        if (paymentRef && paymentRef.current) {
            dataManage.activeTab == data.id && paymentRef.current.open();
        }
    }

    useEffect(() => {
        window.eventEmiter.on("eventChangePayment", () => {
            onOpenModal()
        });
        return () => {
            window.eventEmiter.off("eventChangePayment", () => {
                onOpenModal()
            });
        };
    }, []);

    const renderPaymentSelect = () => {
        let payment = cacheStore.listPaymentMethods.find(x => x.id === data?.payment_method_id);
        let moneyAccount = payment?.money_accounts.find(x => x.id === data.money_account_id);
        return <div className="flex flex-col bg-blue-50 p-3">
            <div className="flex flex-row items-center space-x-2  justify-between">
                <span className="line-clamp-1 font-medium">{payment?.name}</span>
                <button onClick={() => paymentRef.current.open()}>
                    <Icon path={mdiReload} size={"20px"} color={Colors.green[500]} />
                </button>
            </div>
            {moneyAccount &&
                <button
                    className={classNames("flex flex-row mt-1 space-x-2 w-full items-start justify-start",
                    )}
                >
                    <img className="w-8 h-8"
                        src={"/images/icons-new/icon-bank.png"} />
                    <div className="flex flex-col items-start">
                        <span className="text-lmd font-medium">{moneyAccount.owner} <span className="text-xs">({moneyAccount.account_type.text})</span></span>
                        <span className="text-lmd text-left">{moneyAccount.number} - {moneyAccount.bank_name}</span>
                    </div>
                </button>
            }
        </div>
    }

    return <div className="p-3 py-2 border-t">
        <div className="flex flex-row items-center space-x-1">
            <span className="text-lg">{t("payment_method")}</span>
            <span className="text-blue-400">({t("change_payment_f7")})</span>
        </div>
        {data.payment_method_id ?
            renderPaymentSelect()
            :
            <button onClick={() => paymentRef.current.open()}>
                <span className="text-blue-400">{t("select_payment")}</span>
            </button>
        }

        <ModalSelectPayment ref={paymentRef} />

    </div>
})