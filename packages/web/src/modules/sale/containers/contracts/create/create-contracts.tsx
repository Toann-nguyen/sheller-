import { isNullOrEmpty } from "core-common"
import { CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE, CONTRACT_PAYMENT_PERIOD_TYPE } from "core-model"
import { useCreateContractssContext, useManagementContractsContext } from "core-modules"
import { SHIPPING_FEE_PAY_TYPE } from "core-server"
import { observer } from "mobx-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, Toast } from "web-components"
import { ModalNotiFyWarning } from "web-container"
import { HeaderCreateContracts } from "./header-create-contracts"
import { InfoCreateContracts } from "./info-contracts"
import { TabsCreateContracts } from "./tabs-create-contracts"

type buttonActionType = "complete" | "print"

export const CreateContractsContainer = observer(() => {
    const [t,] = useTranslation("contracts");
    const { onRefresh } = useManagementContractsContext()
    const [openModal, setOpenModal] = useState(false)
    const [openDeleteModal, setOpenDeleteModal] = useState(false)
    const { onClear, updateContract, onCancelContract, data, loading } = useCreateContractssContext()

    const onClose = () => {
        onClear()
        onRefresh()
        setOpenModal(false)
        setOpenDeleteModal(false)
    }

    const onConfirmCancelContract = async () => {
        try {
            showLoading()
            let res = await onCancelContract()
            if (res.status) {
                Toast(res.message || "", "success")
                onClose()
            } else {
                Toast(res.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.error(error)
        }
    }

    const onCancel = async () => {
        setOpenDeleteModal(true)
    }

    const validateRequireField = async () => {
        let pass = true
        data.erroChoseTemplateContract = undefined;
        data.errorChoseCustoemr = undefined;
        data.errorFillContractNumber = undefined;
        data.errorFillContractValue = undefined;
        if (isNullOrEmpty(data.customer?.id) && isNullOrEmpty(data.contact?.id)) {
            data.errorChoseCustoemr = "error_chose_customer";
            pass = false
        }
        if (isNullOrEmpty(data.contract_template?.id)) {
            data.erroChoseTemplateContract = "error_chose_template"
            pass = false
        }
        if (isNullOrEmpty(data.contract_number)) {
            data.errorFillContractNumber = "error_fill_contract_number"
            pass = false
        }
        if (isNullOrEmpty(data.contract_value)) {
            data.errorFillContractValue = "error_fill_contract_value"
            pass = false
        }
        return pass
    }

    const onUpdateDraft = async () => {
        try {
            let pass = true
            if (pass) {
                showLoading()
                let res = await updateContract("draft")
                if (res.status) {
                    Toast(res.message || "", "success")
                    onClose()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.error(error)
        }
    }

    const checkInputGaurantee = async () => {
        let pass = true
        if (isNullOrEmpty(data.month_gaurantee)) {
            Toast(t("error_fill_month_gaurantee"), "error")
            return pass = false
        }
        if (data.is_active_write_gaurantee && isNullOrEmpty(data.gaurantee_policy)) {
            Toast(t("error_fill_gaurantee_policy"), "error")
            return pass = false
        }
        return pass
    }

    const checkInputMaintain = async () => {
        let pass = true
        if (isNullOrEmpty(data.month_maintaince)) {
            Toast(t("error_fill_month_maintain"), "error")
            return pass = false
        }
        if (data.is_active_write_maintain && isNullOrEmpty(data.maintaince_policy)) {
            Toast(t("error_fill_maintain_policy"), "error")
            return pass = false
        }
        return pass
    }
    const checkInputSellerTransfer = async () => {
        console.log(data?.shipping_fee_buyer_pay_type, "data?.shipping_fee_buyer_pay_type")

        let pass = true
        if (data?.shipping_fee > 0) {
            if (!data?.shipping_fee_pay_type) {
                Toast(t("error_shipping_select_fee_pay"), "error")
                return pass = false;
            }
            if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER && !data.shipping_fee_buyer_pay_type) {
                Toast(t("error_shipping_fee_pay_for"), "error")
                return pass = false;
            }
            if (data?.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH && !data.shipping_fee_buyer_pay_type) {
                Toast(t("error_shipping_fee_pay_for"), "error")
                return pass = false;
            }
        }
        if (isNullOrEmpty(data.shipping_address?.id)) {
            Toast(t("error_shipping_address"), "error")
            return pass = false;
        }
        return pass
    }

    const checkInputProposePayment = async () => {
        let pass = true
        if (isNullOrEmpty(data.propose_payment_before)) {
            Toast(t("error_fill_propose_payment_before"), "error")
            return pass = false
        }

        return pass
    }
    const checkInputExportVatInvoice = async () => {
        let pass = true
        if (isNullOrEmpty(data.export_vat_adress?.tax_code)) {
            Toast(t("error_select_tax_address"), "error")
            return pass = false
        }
        return pass
    }

    const checkInputPaymentMethod = async () => {
        let pass = true
        if (data?.option_payment === undefined) {
            Toast(t("error_select_plan"), "error");
            return pass = false
        }
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE) {
            if (data?.option_deposit?.is_deposit && data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE && !data?.option_deposit?.deposit_money_option.day) {
                Toast(t("error_select_day_deposit"), "error");
                return pass = false
            }

            if (data?.option_deposit?.is_deposit && data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE && !data?.option_deposit?.back_deposit.day) {
                Toast(t("error_select_day_back_deposit"), "error");
                return pass = false
            }

            if (data?.option_payment && !data?.option_deposit?.option_one_deposit.day) {
                Toast(t("error_time_payment_plan"), "error");
                return pass = false
            }

            if (data?.option_deposit?.option_one_deposit.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE && !data?.option_deposit?.option_one_deposit.day) {
                Toast(t("error_day_payment_plan"), "error");
                return pass = false
            }

            if (data?.option_deposit?.is_deposit) {
                if (!data?.option_deposit.deposit_money_option.type) {
                    Toast(t("error_deposit_pay"), "error");
                    return pass = false
                }
                if (!data?.option_deposit.back_deposit.type) {
                    Toast(t("error_select_day_back_deposit"), "error");
                    return pass = false
                }
            }
        }

        if (data?.option_payment === CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
            if (data?.option_deposit?.is_deposit) {
                if (!data?.option_deposit?.deposit_money || data?.option_deposit.deposit_money === 0) {
                    Toast(t("error_deposit_money"), "error");
                    return pass = false
                }
                if (!data?.option_deposit?.deposit_money_option.type) {
                    Toast(t("error_select_day_deposit"), "error");
                    return pass = false
                }
                if (data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE && !data?.option_deposit?.deposit_money_option.day) {
                    Toast(t("error_select_day_deposit"), "error");
                    return pass = false
                }

                if (!data?.option_deposit?.back_deposit.type) {
                    Toast(t("error_select_day_back_deposit"), "error");
                    return pass = false
                }
                if (data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE && !data?.option_deposit?.back_deposit.day) {
                    Toast(t("error_select_day_back_deposit"), "error");
                    return pass = false
                }
            }

            let totalAmountDeposit = 0;
            if (data?.option_payment === CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
                if (data?.option_deposit!.data_deposit.find(x => x.price === 0)) {
                    Toast(t("error_money_paymen_plan"), "error");
                    return pass = false

                }
                if (data?.option_deposit?.is_deposit && data?.option_deposit.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD) {
                    data?.option_deposit!.data_deposit.forEach((element, i) => {
                        totalAmountDeposit += Number(element.price)
                    });
                } else {
                    data?.option_deposit!.data_deposit.forEach((element, i) => {
                        totalAmountDeposit += Number(element.price)
                    });
                }
                if (data.shipping_fee_in_separate_bill) {
                    totalAmountDeposit = totalAmountDeposit + Number(data.shipping_fee_for_buyer);
                }
                if (data?.total_payment_price_plan !== totalAmountDeposit) {
                    Toast(t("error_total_payment_money"), "error");
                    return pass = false
                }

            }
            if (data?.option_deposit?.is_deposit &&
                data?.option_deposit?.option_one_deposit.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE &&
                data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE &&
                data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD) {
                Toast(t("error_pay_back_deposit"), "error");
                return pass = false
            }
        }

        return pass
    }

    const validateInputAll = async () => {
        let pass = true
        try {
            if (data.payment_method) {
                pass = await checkInputPaymentMethod() && pass
            }
            if (data.is_active_write_gaurantee) {
                pass = await checkInputGaurantee() && pass
            }
            if (data.is_active_write_maintain) {
                pass = await checkInputMaintain() && pass
            }
            if (data.is_seller_transfer) {
                pass = await checkInputSellerTransfer() && pass
            }
            if (data.is_propose_payment) {
                pass = await checkInputProposePayment() && pass
            }
            if (data.is_export_vat_invoince) {
                pass = await checkInputExportVatInvoice() && pass
            }
            return pass
        } catch (error) {
            return pass = false
        }

    }

    const onCallComplete = async () => {
        showLoading()
        let res = await updateContract(undefined)
        if (res.status) {
            Toast(res.message || "", "success")
            onClose()
        } else {
            Toast(res.message || "", "error")
        }
        hideLoading()
    }

    const onCompleteContract = async () => {
        try {
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let pass = await validateRequireField()
            let pass1 = false

            if (pass) {
                pass1 = await validateInputAll()
            }
            if (pass1) {
                setOpenModal(true)
            }
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        if (loading) {
            showLoading()
        } else {
            hideLoading()
        }
        return () => {
            hideLoading()
        }
    }, [loading])

    return (
        <div className=" w-full">
            <HeaderCreateContracts onClose={onClose} />
            <InfoCreateContracts />
            <TabsCreateContracts />
            <div className=" w-full flex flex-row justify-end py-2.5 px-3 gap-x-2 border-y border-gray-100">
                <ButtonBase label={t("cancl")!} onClick={() => onCancel()} size="xs" />
                <ButtonBase
                    type="submit"
                    label={t("save_draft")!}
                    template="ActionBlueOutline"
                    iconLeft="save-outline"
                    onClick={() => {
                        onUpdateDraft()
                    }}
                    size="xs" />
                <ButtonBase
                    type="submit"
                    label={t("complete")!}
                    template="ActionBlue"
                    iconLeft="complete-outline"
                    onClick={() => {
                        onCompleteContract()
                    }}
                    size="xs" />

            </div>
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenModal}
                isOpenModal={openModal}
                onCancel={() => { setOpenModal(false) }}
                onConfirm={() => onCallComplete()}
                message={t("please_check_infor")}
            />
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenDeleteModal}
                isOpenModal={openDeleteModal}
                onCancel={() => { setOpenDeleteModal(false) }}
                onConfirm={() => onConfirmCancelContract()}
                message={t("error_confirm_delete")}
            />
        </div>
    )
})