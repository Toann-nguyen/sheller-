import { Modal } from "antd"
import classNames from "classnames"
import { getColorFromId } from "core-common"
import { ADVANCE_REFUND_MONEY_RECEIVER_TYPE, ADVANCE_REFUND_MONEY_TYPE, LegalModel } from "core-model"
import { CreateBankAccountProvider, useCreateAdvanceRefundMoneyContext, useManagementAdvanceMoneyContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import moment from "moment"
import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import { StepTrackbarCreateAdvanceRefundMoney } from "src/modules/accountant/components/advance-refund-money/create-advance-refund-money/step-trackbar-create-advance-refund-money"
import { DatePickerAnt, IconBase, ImageView, InputEditing, RadioGroup } from "web-components"
import { DropdownSelectApprovals } from "../../dropdown-select-approvals"
import { DropdownSelectBankUserVendor } from "../../dropdown-select-bank-user-vendor"
import { DropdownSelectBeneficiary } from "../../dropdown-select-beneficiary"
import { DropdownSelectProponent } from "../../dropdown-select-proponent"
import { FooterContentCreateAdvanceRefundMoney } from "./footer-content-create-advance-money/footer-content-create-advance-refund-money"
import { ModalCreateBankAccount } from "./modal-create-bank-account/modal-create-bank-account"
const { confirm } = Modal

interface IProps {
  step: number
  setStep: (value: number) => void
}

export const ContentCreateAdvanceRefundMoney = observer(({ step, setStep }: IProps) => {
  const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const [infoCompany, setInforCompany] = useState<LegalModel>(new LegalModel())
  const { data, convertProponent, getDetailBankAccount, deleteApprovals, convertToApprovals } = useCreateAdvanceRefundMoneyContext();
  const { itemUpdate } = useManagementAdvanceMoneyContext()
  const [isOpenModalCreateBank, setOpenModalCreateBank] = useState(false)
  const { cacheStore } = useCoreStores();
  const { sessionStore } = useCoreStores()

  useMemo(() => {
    setInforCompany(cacheStore.infoCompany)
  }, [])

  const renderObjectType = (item) => {
    let result = 4;
    if (item === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF) {
      result = 5
    }
    if (item === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR) {
      result = 4
    }
    return result
  }

  const handleSelectApprover = (user) => {
    if (data.approvals && data.approvals.length >= 5) {
        confirm({
            title: t('warning'),
            content: t('maximum_5_approvers'),
            okText: t('confirm'),
            onOk() {
                console.log('OK');
            },
            onCancel() {
                console.log('Cancel');
            },
        })
        return
    }
    convertToApprovals(user)
}

  return (
    <>
      <div>
        <div className="flex items-center justify-between gap-3 px-3 py-8 border-dashed border-b border-gray-100">
          <span className="text-llg text-gray-900 font-medium flex-none min-w-[120px]">{data.code ? `#${data?.code}` : ""}</span>
          <div className="text-xl text-gray-900 font-semibold">{t('advance').toUpperCase()}</div>
          <StepTrackbarCreateAdvanceRefundMoney step={step} />
        </div>
        <div className="grid grid-cols-3 gap-10 py-3 text-gray-900 text-md">
          <div className="flex flex-col gap-0.5">
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('create_by')}:</span>
              <div className="w-full flex items-center">
                <InputEditing
                  value={sessionStore?.profile?.fullname}
                  disabled={true}

                // onChange={(value) => setData({ ...data, report_name: value! })!}
                />
              </div>
            </div>
            <div className="min-h-[22px] items-start flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('proponent')}:</span>
              <div className="w-full flex flex-col gap-0.5">
                <DropdownSelectProponent
                  placeholder="select_proponent"
                  onSelect={item => convertProponent(item)}
                  value={data.requested_by_name}
                />
                {data?.err_request_by_user && <span className="text-red-300 text-lxs">{t(data.err_request_by_user)}</span>}
              </div>
            </div>
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('department')}:</span>
              <div className="w-full flex items-center">
                <InputEditing
                  value={data.department ? data.department : t('not_have')!}
                  placeholder={t("department") || ""}
                  // disabled={true}
                  onChange={(value) => {
                    data.department = value
                  }}
                />
              </div>
            </div>
            <div className="min-h-[22px] flex items-center gap-2">
              <span className="w-[100px] flex-none text-right">{t('create_at')}:</span>
              <div className="w-full flex items-center">
                <span className="text-lmd">{data?.created_at}</span>
              </div>
            </div>
            <div className="min-h-[22px] flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('advance_date2')}:</span>
              <div className="w-full flex flex-col gap-0.5">
                <DatePickerAnt
                  format="DD/MM/YYYY"
                  placeholder={"DD/MM/YYYY"}
                  className="px-0 w-full text-lmd"
                  value={data.advances_date ? moment(data.advances_date) : undefined}
                  onChange={(value) => {
                    data.advances_date = moment(value)
                  }}
                  disableDate="before"
                />
                {data?.err_advance_date && <span className="text-red-300 text-lxs">{t(data.err_advance_date)}</span>}
              </div>
            </div>
            <div className="min-h-[22px] flex gap-2">
              <span className="w-[100px] flex-none text-right">{t('refund_deadline2')}:</span>
              <div className="w-full flex flex-col gap-0.5">
                <DatePickerAnt
                  format="DD/MM/YYYY"
                  placeholder={"DD/MM/YYYY"}
                  className="px-0 w-full text-md"
                  minimumDate={data.advances_date ? moment(data.advances_date) : undefined}
                  value={data.return_advances_due_date ? moment(data.return_advances_due_date) : undefined}
                  onChange={(value) => {
                    data.return_advances_due_date = moment(value)
                  }}
                  disableDate="before"
                />
                {data?.err_return_date && <span className="text-red-300 text-lxs">{t(data.err_return_date)}</span>}

              </div>
            </div>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="font-medium min-h-[22px]">
              {t('beneficiary2')}:
            </div>
            {/* <div className="w-full min-h-[22px] flex items-center"> */}
            <div className="flex flex-col gap-1 text-gray-900">
              <DropdownSelectBeneficiary
                placeholder={"enter_beneficiary"}
                value={data.receiver_info}
                onSelect={async (item) => {
                  data.receiver_info = {
                    id: item?.id,
                    name: item?.name || item?.fullname,
                    phone_number: item?.phone_number,
                    province: item?.province,
                    province_gso_id: item?.province_gso_id,
                    district: item?.district,
                    district_gso_id: item?.district_gso_id,
                    ward: item?.ward,
                    ward_gso_id: item?.ward_gso_id,
                    address: item?.address
                  }
                  await getDetailBankAccount(item.id, data.receiver_type)
                }}
                data={data}
              />
              {
                data?.receiver_info && <>
                  <div className="flex items-center gap-1">
                    <span>{t('phone_number_short')}:</span>
                    <span>{data?.receiver_info?.phone_number}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="flex-none">{t('address')}:</span>
                    <span className="line-clamp-1">{data?.receiver_info?.address ? `${data?.receiver_info?.address}, ${data?.receiver_info?.ward}, ${data?.receiver_info?.district}, ${data?.receiver_info?.province}` : t('not_have')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span>{t('type')}:</span>
                    <RadioGroup
                      value={data.type}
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
                      onChange={(value) => {
                        data.type = value
                      }}
                    />
                  </div>

                  {
                    data?.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER &&
                    data?.receiver_bank_account?.id &&
                    <DropdownSelectBankUserVendor
                      data={data?.receiver_info}
                      placeholder={t("enter_beneficiary")!}
                      value={data?.receiver_bank_account}
                      onSelect={(item) => { data.receiver_bank_account = item }}
                      receiver_type={data?.receiver_type}
                    />
                  }
                  {
                    data?.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER &&
                    !data?.receiver_bank_account?.id &&
                    <div className="flex items-center justify-center gap-1 bg-gray-50 py-2.5 px-3">
                      <span className="text-gray-500">{t('there_are_no_beneficiary_accounts_yet')}.</span>
                      <button
                        className="text-blue-400 cursor-pointer"
                        onClick={() => setOpenModalCreateBank(true)}
                      >
                        {t('add_account')}
                      </button>
                    </div>

                  }
                </>
              }

            </div>
          </div>
          <div className="px-3">
            <div className={classNames(" pb-3 flex items-center justify-between gap-2",
              { "px-3": data?.approvals?.length !== 0 && data?.approvals }
            )}>
              <div className="font-medium">{t('approver')}:</div>
                <DropdownSelectApprovals
                  placeholder={"enter_approver"}
                  value={data?.approvals?.[0]?.id}
                  onSelect={(item) => handleSelectApprover(item)}
                  data={data}
                  exclude_ids={data?.approvals?.map(el => el.id!)}
                />
            </div>
            {data?.err_approval_user && <span className="text-red-300 text-lxs">{t(data?.err_approval_user)}</span>}
            <div className="flex flex-col h-[170px] overflow-y-auto">
              {data?.approvals?.map((item, index) => (
                <div key={index} className={classNames("flex flex-row items-center w-full gap-2 px-3 py-2 hover:shadow-md hover:border hover:border-gray-50 group",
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
                  <div className="w-full items-start flex flex-col gap-1 text-lmd">
                    <span className="font-medium text-gray-900">{item?.fullname}</span>
                    <span className="text-gray-700">{item?.position}</span>
                  </div>
                  <button
                    onClick={() => deleteApprovals(Number(item.id))}
                    className="w-[30px] h-[30px] flex-none invisible group-hover:visible hover:bg-gray-50 rounded-full text-gray-400 hover:text-red-300"
                  >
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              ))}

            </div>
          </div>
        </div>
        <FooterContentCreateAdvanceRefundMoney />
      </div>
      {isOpenModalCreateBank &&
        <CreateBankAccountProvider object_type={renderObjectType(data?.receiver_type)} object_id={data?.receiver_info?.id}>
          <ModalCreateBankAccount
            open={isOpenModalCreateBank}
            setOpen={setOpenModalCreateBank}
            getDetailBankAccount={async () => await getDetailBankAccount(data?.receiver_info?.id, data?.receiver_type)}
          />
        </CreateBankAccountProvider>
      }
    </>
  )
})
