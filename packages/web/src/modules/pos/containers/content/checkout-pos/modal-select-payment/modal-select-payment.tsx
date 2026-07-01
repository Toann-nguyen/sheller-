import { Modal } from "antd";
import classNames from "classnames";
import { usePOSOrderContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import React, { useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
interface IProps {

}

export const ModalSelectPayment = observer(React.forwardRef(({ }: IProps, ref) => {
    const { t, } = useTranslation("pos");
    const { data } = usePOSOrderContext();
    const { cacheStore } = useCoreStores()
    const [isOpen, setOpen] = useState<boolean>(false);

    const onSelectPaymentMethod = (item) => {
        if (data?.payment_method_id !== item.id) {
            data!.money_account_id = undefined
            if (item.money_accounts.length > 0) {
                data!.money_account_id = item.money_accounts[0].id;
                data.money_account = item.money_accounts[0];
            }
        }
        data!.payment_method_id = item.id;
        data.payment_method = item;
    }

    const open = () => {
        setOpen(true)
    }

    const close = () => {
        setOpen(false)
    }

    useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    return <Modal open={isOpen} className="modal-select-payment"
        onOk={() => { close() }}
        onCancel={() => { close() }}
        closable={false}
        footer={null}
    >
        <div className="w-full flex flex-col ">
            <div className="h-12 pl-3 w-full flex flex-row justify-between items-center border-b">
                <span className="text-lg font-medium">{t("select_payment_method")}</span>
                <ButtonIcon icon="close-outline"
                    onClick={close}
                />
            </div>
            <div className="flex flex-row h-[400px] items-start">
                <div className="h-full overflow-y-auto border-r w-[174px] flex-none">
                    {cacheStore.listPaymentMethods.map((item, index) =>
                        <button
                            key={index}
                            className={classNames("flex flex-row w-full items-center h-10 p-3 border-b overflow-hidden",
                                { "bg-blue-50": item.id === data!.payment_method_id }
                            )}
                            onClick={(e) => {
                                onSelectPaymentMethod(item)
                                e.stopPropagation()
                            }}>
                            <span className="line-clamp-1 text-ellipsis text-left">{item.name}</span>
                        </button>

                    )}
                </div>
                <div className="w-full h-full overflow-y-auto grid grid-cols-2 gap-4 p-4">
                    {data.payment_method?.money_accounts?.map((money, j) =>
                        <button key={j}
                            className={classNames("flex flex-row border justify-between space-x-2 w-full p-2 items-center",
                                { "bg-blue-50": data?.money_account_id === money.id }
                            )}
                            onClick={(e) => {
                                data!.money_account_id = money.id;
                                data.money_account = money;
                                e.stopPropagation();
                            }}
                        >
                            <div className="flex flex-row items-center space-x-2">
                                <img className="h-8 object-contain"
                                    src={money?.bank_logo || "/images/icons-new/icon-bank.png"} />
                                <div className="flex flex-col items-start">
                                    <span className="font-medium">{money.owner} {money.account_type.text ? <span className="text-xs">({money.account_type.text})</span> : null}</span>
                                    <span className="text-left text-xs">{money.number}</span>
                                </div>
                            </div>
                            {money.id === data!.money_account_id &&
                                <div>
                                    <IconBase icon="complete" color={Colors.green[600]} size={16} />
                                </div>
                            }
                        </button>
                    )}
                </div>
            </div>
            <div className="flex flex-row items-center justify-end border-t w-full space-x-3 px-3 py-2">
                <ButtonBase template="ActionBase" size="xs" label={t("close")!} onClick={close} />
                <ButtonBase template="ActionBlue" size="xs" label={t("confirm")!} onClick={close} />
            </div>
        </div>
    </Modal>
}))