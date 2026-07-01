import classNames from "classnames";
import { getColorFromId } from "core-common";
import { ADVANCE_REFUND_MONEY_TYPE, INDIVIDUAL_APPROVAL_STATUS } from "core-model";
import { useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { StepTrackbarCreateAdvanceRefundMoney } from "src/modules/accountant/components/advance-refund-money/create-advance-refund-money/step-trackbar-create-advance-refund-money";
import { IconBase, ImageView, RadioGroup } from "web-components";
import { FooterContentCreateAdvanceRefundMoney } from "../content-create-advance-refund-money/footer-content-create-advance-money/footer-content-create-advance-refund-money";

interface IProps {
  step: number;
  setStep: (value: number) => void;
}

export const ContentCreateAdvanceRefundMoneyStep2 = observer(({ step, setStep }: IProps) => {
  const [t] = useTranslation("accountant", { keyPrefix: "advance_refund_money" });
  const { itemUpdate } = useManagementAdvanceMoneyContext();
  const { resendRequest } = useCreateAdvanceRefundMoneyContext();
  const [openModal, setOpenModal] = useState(false)
  const [itemRequest, setItemRequest] = useState<any>(null)

  const renderAppoverable = (approvalStatus) => {
    if (approvalStatus === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_NEW) {
      return <span className="text-lxs text-gray-700">{t('not_approved_yet')}</span>
    }
    if (approvalStatus === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_REJECTED) {
      return <span className="text-lxs text-red-300">{t('refuse')}</span>
    }
    if (approvalStatus === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_OK) {
      return <span className="text-lxs text-green-600">{t('agree')}</span>
    }
    return <span className="text-lxs text-gray-700">{t('not_approved_yet')}</span>
  }

  return (
    <>
      <div>
        <div className="flex items-center justify-between gap-3 px-3 py-8 border-dashed border-b border-gray-100">
          <span className="text-llg text-gray-900 font-medium">#{itemUpdate?.code}</span>
          <div className="text-xl text-gray-900 font-semibold">{t('advance').toUpperCase()}</div>
          <StepTrackbarCreateAdvanceRefundMoney step={step} />
        </div>
        <div className="grid grid-cols-3 gap-10 py-3 text-gray-900 text-md">
          <div className="flex flex-col gap-0.5">
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('create_by')}:</span>
              <span>{itemUpdate?.created_by_name}</span>
            </div>
            <div className="min-h-[22px] items-start flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('proponent')}:</span>
              <span>{itemUpdate?.requested_by_name}</span>
            </div>
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('department')}:</span>
              <span>{itemUpdate?.department ? itemUpdate?.department : t('not_have')!}</span>
            </div>
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('create_at')}:</span>
              <span>{moment(itemUpdate?.created_at).format("DD/MM/YYYY")}</span>
            </div>
            <div className="min-h-[22px] flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('advance_date2')}:</span>
              <span>{itemUpdate?.advances_date ? moment(itemUpdate?.advances_date).format("DD/MM/YYYY") : undefined}</span>
            </div>
            <div className="min-h-[22px] flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('refund_deadline2')}:</span>
              <span>{itemUpdate?.return_advances_due_date ? moment(itemUpdate?.return_advances_due_date).format("DD/MM/YYYY") : undefined}</span>
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="font-medium min-h-[22px]">
              {t('beneficiary2')}:
            </div>
            <div className="flex flex-col gap-1 text-gray-900">
              <span>{itemUpdate?.receiver_info?.name}</span>
              {
                itemUpdate?.receiver_info && <>
                  <div className="flex items-center gap-1">
                    <span>{t('phone_number_short')}:</span>
                    <span>{itemUpdate?.receiver_info?.phone_number}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{t('address')}:</span>
                    <span>{itemUpdate?.receiver_info?.address ? itemUpdate?.receiver_info?.address : t('not_have')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{t('type')}:</span>
                    <RadioGroup
                      value={itemUpdate.type}
                      data={[
                        {
                          value: ADVANCE_REFUND_MONEY_TYPE.CASH,
                          label: t('cash')
                        },
                        {
                          value: ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER,
                          label: t('transfer')
                        }
                      ]}
                    />
                  </div>

                  {itemUpdate?.receiver_bank_account?.id && <div className="w-full flex items-center gap-2">
                    <ImageView
                      src={itemUpdate?.receiver_bank_account?.bank_logo}
                      className="w-[70px] h-[36px] flex-none object-contain border border-gray-100 px-1 py-0.5"
                    />
                    <div className="w-full flex flex-col gap-0.5">
                      <div className="flex items-center justify-between">
                        <span className="text-llg font-medium">{itemUpdate?.receiver_bank_account?.number}</span>
                      </div>

                      <span className="text-lxs text-gray-700">{itemUpdate?.receiver_bank_account?.bank_name}</span>
                    </div>
                  </div>}
                </>
              }

            </div>
          </div>
          <div className="px-3">
            <div className={classNames("font-medium border-gray-100 mb-1",
              { "px-3": itemUpdate?.approvals?.length !== 0 && itemUpdate?.approvals }
            )}>
              {t('approver')}:
            </div>
            <div className="flex flex-col h-[150px] overflow-y-auto">
              {itemUpdate?.approvals?.map((item, index) => (
                <div key={index} className={classNames("flex flex-row items-center w-full gap-2 px-3 py-2 border-b border-gray-100 hover:shadow-md group",
                  { "border-t border-gray-100 mt-3": index === 0 },
                )}>
                  {
                    item?.avatar_image_id ?
                      <ImageView id={item?.avatar_image_id} className="w-10 h-10 flex-none object-cover rounded-full" />
                      :
                      <div style={{ backgroundColor: getColorFromId(item.id!) }}
                        className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                        <span className='text-[28px] leading-[36px]'>{item?.fullname?.charAt(0)?.toUpperCase()}</span>
                      </div>
                  }
                  <div className={classNames("w-full items-start flex flex-col text-lmd",
                    {
                      "gap-2":
                        (item?.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_OK ||
                          item?.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_NEW)
                    },
                    { "gap-0.5": item?.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_REJECTED },
                  )}>
                    <div className="w-full flex items-center justify-between">
                      <div className="font-medium text-gray-900 ">{item?.fullname}</div>
                      {item?.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_REJECTED &&
                        <button
                          onClick={() => {
                            setItemRequest(item)
                            setOpenModal(true)
                          }}
                          className="text-gray-500 h-6 w-6 rounded-full hover:text-green-400 hover:bg-gray-50"
                        >
                          <IconBase icon="refresh-outline" size="12" color="currentColor" />
                        </button>
                      }
                    </div>
                    <div className="w-full flex items-center justify-between">
                      <span className="text-gray-700">{item?.position}</span>
                      {renderAppoverable(item?.approval_status)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <FooterContentCreateAdvanceRefundMoney />

      </div>
      {
        openModal && <ModalConfirmationDelete
          setOpen={setOpenModal}
          openModal={openModal}
          modalLabel={t('notification')}
          modalTitle={t('note')}
          modalContent={`${t('are_you_sure_you_want_to_send_an_approval_request_to')} "${itemRequest?.fullname}" ${t('not')} ?`}
          modalCancel={t('cancel')}
          modalSave={t('confirm')}
          onClickSave={async () => await resendRequest(Number(itemUpdate?.id), Number(itemRequest?.id))}
        />
      }
    </>
  )
})
