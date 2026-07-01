import { getColorFromId } from 'core-common'
import { APPROVE_PAYMENT_ORDER_TYPE } from 'core-model'
import { useCreatePaymentOrderBillContext } from 'core-modules'
import { ApproverPaymentOrder } from 'core-server'
import { observer } from 'mobx-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { hideLoading, showLoading } from 'web-common'
import { ButtonIcon, ImageView, Toast } from 'web-components'
import { ModalNotiFyWarning } from 'web-container'

interface Iprops {
    approver: ApproverPaymentOrder
}

export const ItemApprover = observer(({ approver }: Iprops) => {
    const { data, removeApprover, resendApproveRequest } = useCreatePaymentOrderBillContext()
    const [t] = useTranslation("payment-order");
    const [openResendModal, setOpenResendModal] = useState(false)

    const onResendApprove = async () => {
        showLoading()
        let res = await resendApproveRequest(approver.id!)
        if (res.status) {
            Toast(res.message || "", 'success')
            setOpenResendModal(false)
        } else {
            Toast(res.message || "", 'error')
        }
        hideLoading()
    }

    const returnStatusString = () => {
        switch (Number(approver.approval_status)) {
            case APPROVE_PAYMENT_ORDER_TYPE.WAITING:
                return <span>{t("not_approved")}</span>
            case APPROVE_PAYMENT_ORDER_TYPE.REJECT:
                return <span className='text-red-400'>{t("reject")}</span>
            case APPROVE_PAYMENT_ORDER_TYPE.APPROVE:
                return <span className='text-green-500'>{t("agree")}</span>
            default:
                return null
        }
    }

    return (
        <div
            className="cursor-pointer group hover:shadow-md items-center w-full flex flex-row py-2.5 px-3 border-b border-gray-100  space-x-1.5">
            <div className="flex flex-row items-center gap-2 w-full ">
                <div className="flex flex-row space-x-2 items-center w-full">
                    {approver.avatar_image_id ?
                        <ImageView id={approver.avatar_image_id} className="w-[40px] h-[40px] flex-none rounded-full" />
                        :
                        <div style={{ backgroundColor: getColorFromId(approver.id!) }}
                            className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                            <span className="font-medium text-[28px]">{approver.fullname?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    }
                    <div className="flex flex-col text-lmd items-start space-y-1">
                        <span className='font-medium'>
                            {approver.fullname}
                        </span>
                        <span>{approver.position}</span>
                    </div>
                </div>
                {data.step == 1 && <ButtonIcon
                    icon='delete-outline'
                    className='group-hover:visible group-hover:text-baseGray-60 group-focus-within:visible invisible'
                    // color={Colors.red[300]}
                    onClick={() => removeApprover(approver)}
                />}
                {data.step > 1 &&
                    <div className='flex flex-col flex-none'>
                        {approver.approval_status == APPROVE_PAYMENT_ORDER_TYPE.REJECT && <button
                            onClick={() => setOpenResendModal(true)}
                        >
                            <ButtonIcon
                                onClick={() => { setOpenResendModal(true) }}
                                icon='refresh-outline'
                                size='xs'
                            />
                        </button>}
                        <div className=''>
                            {returnStatusString()}
                        </div>
                    </div>
                }
            </div>
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={setOpenResendModal}
                isOpenModal={openResendModal}
                onCancel={() => { setOpenResendModal(false) }}
                onConfirm={() => onResendApprove()}
                message={t("confirm_resend_approval_request", { name: approver.fullname })}
            />
        </div>
    )
})
