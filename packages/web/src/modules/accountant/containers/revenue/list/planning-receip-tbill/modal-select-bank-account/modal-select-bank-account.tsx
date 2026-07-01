import { mdiCheckCircle } from '@mdi/js';
import Icon from '@mdi/react';
import { Modal } from 'antd';
import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { ListAccountModel, PaymentMethodModel, ResponseUseCase } from 'core-model';
import { useCoreStores } from 'core-store';
import { observer } from 'mobx-react';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
import "./modal-select-bank-account.css";

interface IProps {
    onSelect: (bankAcc: {
        account: ListAccountModel,
        payement: PaymentMethodModel
    }) => void
    isShowBankAmmount?: boolean
}

export const ModalSelectBankAccount = observer(forwardRef(({ onSelect, isShowBankAmmount = false }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState<boolean>(false)
    const [paymentSelect, setPaymentSelect] = useState<PaymentMethodModel | undefined>()
    const [accountSelect, setAccountSelect] = useState<ListAccountModel | undefined>()
    const { cacheStore } = useCoreStores()
    const paymentMethod = cacheStore.listPaymentMethods

    const onCloseModal = () => {
        setOpenModal(false)
    }
    const onOpenModal = () => {
        setOpenModal(true)
    }

    useEffect(() => {
        setPaymentSelect(paymentMethod?.[0])
    }, [paymentMethod])

    useImperativeHandle(ref, () => ({
        open: onOpenModal,
        close: onCloseModal
    }))

    const checkDataSelect = async () => {
        let res: ResponseUseCase<any> = {
            data: undefined,
            message: "",
            status: false
        }

        if (paymentSelect == undefined) {
            res.message = "please_select_payment_method"
            return res
        }
        if (accountSelect == undefined) {
            res.message = "please_select_bank_account"
            return res
        }
        res.status = true
        return res
    }

    const onSelectItem = async () => {
        let res = await checkDataSelect()
        if (res.status) {
            onSelect({
                account: accountSelect!,
                payement: paymentSelect!
            })
            onCloseModal()
        } else {
            Toast(t(res.message || ""), "error")
        }
    }

    return (
        <Modal
            className='modal-select-bank-account'
            closable={false}
            width={"800px"}
            footer={null}
            open={openModal} >
            <div className='h-[500px] w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("chose_payment_method")}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => onCloseModal()}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto flex flex-row '>
                    <div className='flex flex-col h-full w-[175px] border-r border-gray-100'>
                        {paymentMethod?.map((item, index) => (
                            <button
                                onClick={() => {
                                    setPaymentSelect(item),
                                        setAccountSelect(undefined)
                                }}
                                className={classNames(
                                    "p-3 border-b border-gray-100 hover:bg-blue-50 text-left",
                                    { "bg-blue-50": paymentSelect?.id === item.id }
                                )} key={index}>
                                <span className='text-lg font-medium'>{item.name}</span>
                            </button>
                        ))}
                    </div>
                    <div className='flex flex-col w-full '>
                        <div className='grid grid-cols-2 gap-4 w-full p-4 '>
                            {paymentSelect?.money_accounts?.map((item, index) => (
                                <button key={index}
                                    className={classNames("flex flex-row space-x-2 w-full items-center hover:bg-blue-50 p-2 border border-gray-100",
                                        { "bg-blue-50": accountSelect?.id === item.id }
                                    )}
                                    onClick={(e) => {
                                        setAccountSelect(item)
                                    }}
                                >
                                    <img className="w-[82px] h-[32px] object-contain"
                                        src={item?.bank_logo ? item?.bank_logo : "/images/icons-new/icon-bank.png"} />
                                    <div className="flex flex-col items-start justify-start w-full">
                                        <span className="font-medium">{item.owner} <span className="text-xs">({item.account_type?.text})</span></span>
                                        <span className="text-left">{item.number} - {item.bank_name}</span>
                                        {isShowBankAmmount && <span className="text-left">{t("fund_source")} {currencyFormat(Number(item.amount))} {CURRENCY_MONEY.VND}</span>}
                                    </div>
                                    {accountSelect?.id === item.id && <div>
                                        <Icon path={mdiCheckCircle} size={"16px"}
                                            color={Colors.blue[600]}
                                        />
                                    </div>}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    <ButtonBase
                        label={t("comeback")!}
                        onClick={() => onCloseModal()}
                        size="xs"
                    />
                    <ButtonBase
                        label={t("confirm")!}
                        template="ActionBlue"
                        iconLeft="complete"
                        onClick={() => {
                            onSelectItem()
                        }}
                        size="xs" />
                </div>
            </div>
        </Modal >
    )
}));
