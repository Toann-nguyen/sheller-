import { PropsMiningCommissionFeeModel, PropsMiningSectionTimeModel } from "core-model";
import { useCreateMiningApprosalContext } from "core-modules";
import { PROPS_MINING_COMMITSSION_PAYMENT_TYPE, PROPS_MINING_POLICY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { onChangeToNumber } from "web-common";
import { CheckBox, DatePickerAnt, IconBase, RadioGroup2 } from "web-components";

enum TYPE_ADD {
  SECTION = "SECTION",
  SERVICE_FEE = "SERVICE_FEE"
}

export const TabNewPropose = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const { data } = useCreateMiningApprosalContext()
  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div><IconBase icon="c-outline" size={18} color="" /></div>
      case 2:
        return <div><IconBase icon="r-outline" size={18} color="" /> </div >
      default:
        return undefined
    }
  }

  const dataMiningPolicyGroupRadio = [
    {
      value: PROPS_MINING_POLICY_TYPE.OFFICIAL_DEPOSIT,
      label: <div className=" text-gray-500 flex items-center gap-1">
        {renderIcon(1)}
        <span>{t('official_deposit')}</span>
      </div>
    },
    {
      value: PROPS_MINING_POLICY_TYPE.REGISTER_TO_WAIT,
      label: <div className="text-gray-500 flex items-center gap-1">
        {renderIcon(2)}
        <span>{t('register_to_wait')}</span>
      </div>
    },
  ]

  const dataServiceFeePaymentGroupRadio = [
    {
      value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.END_OF_MINING,
      label: t('payment_at_the_end_of_the_mining_period')
    },
    {
      value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.AFTER_SIGN_CONTRACT,
      label: t('payment_immediately_after_the_customer_signs_the_contract')
    },
    {
      value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE.OTHER,
      label: t('other')
    }
  ]

  const handleAddRow = (typeAdd: TYPE_ADD) => {
    if (typeAdd === TYPE_ADD.SECTION && data && data.sections) {
      const newSection = new PropsMiningSectionTimeModel()
      data.sections = [...data.sections, newSection]
    }
    if (typeAdd === TYPE_ADD.SERVICE_FEE && data && data.commission_fees) {
      const newData = new PropsMiningCommissionFeeModel()
      data.commission_fees = [...data.commission_fees, newData]
    }
  }

  const handleRemoveRow = (typeAdd: TYPE_ADD, idx: number) => {
    if (typeAdd === TYPE_ADD.SECTION) {
      data.sections = data.sections?.filter((section, index) => index !== idx)
    }
    if (typeAdd === TYPE_ADD.SERVICE_FEE) {
      data.commission_fees = data.commission_fees?.filter((section, index) => index !== idx)
    }
  }

  return <div className="w-full h-full flex flex-col overflow-y-auto gap-4 p-4 text-lmd text-gray-700">
    <div className="flex flex-none flex-col gap-2">
      <span className="text-gray-900 font-medium">{t("expected")}</span>
      {data?.sections && data?.sections?.length === 1 && <div className="flex items-center gap-4">
        <div className="flex gap-2 items-center">
          <span className="flex-none">{t("start")}:</span>
          <div className="w-full border-b border-gray-100">
            <DatePickerAnt
              value={data.sections?.[0].start_date ? moment(data.sections[0].start_date) : undefined}
              onChange={(value) => {
                if (data.sections) {
                  data.sections[0].start_date = String(value)
                }
              }}
              format="DD/MM/YYYY"
              placeholder={"dd/mm/yyyy"}
              className="p-0 w-full border-b border-gray-100"
              disableDate={"before"}
            />
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <span className="flex-none">{t("end")}:</span>
          <div className="w-full border-b border-gray-100">
            <DatePickerAnt
              value={data.sections?.[0].end_date ? moment(data.sections[0].end_date) : undefined}
              onChange={(value) => {
                if (data.sections) {
                  data.sections[0].end_date = String(value)
                }
              }}
              format="DD/MM/YYYY"
              placeholder={"dd/mm/yyyy"}
              className="p-0 w-full border-b border-gray-100"
              disableDate={"before"}
              disabled={data.sections[0].is_not_determined}
            />
          </div>
        </div>
        <CheckBox
          label={t('not_determined')}
          primary
          size="md"
          checked={data?.sections[0].is_not_determined}
          onChange={() => {
            if (data?.sections) {
              data.sections[0].is_not_determined = !data?.sections[0].is_not_determined
              if (data.sections[0].is_not_determined) {
                data.sections[0].end_date = undefined;
              }
            }
          }}
        />
      </div>}
      {data?.sections && data?.sections?.length >= 2 && data?.sections?.map((it, idx) => (
        <div key={idx} className="w-full h-10 flex-none bg-gray-50 px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-lmd text-gray-900 font-medium">{t('session')} {idx + 1}</span>
            <div className="flex gap-2 items-center">
              <span className="flex-none">{t("start")}:</span>
              <div className="w-full border-b border-gray-100">
                <DatePickerAnt
                  value={data.sections?.[idx].start_date ? moment(data.sections[idx].start_date) : undefined}
                  onChange={(value) => {
                    if (data.sections) {
                      data.sections[idx].start_date = String(value)
                    }
                  }}
                  format="DD/MM/YYYY"
                  placeholder={"dd/mm/yyyy"}
                  className="p-0 w-full border-b border-gray-100"
                  disableDate={"before"}
                />
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <span className="flex-none">{t("end")}:</span>
              <div className="w-full border-b border-gray-100">
                <DatePickerAnt
                  value={data.sections?.[idx].end_date ? moment(data.sections[idx].end_date) : undefined}
                  onChange={(value) => {
                    if (data.sections) {
                      data.sections[idx].end_date = String(value)
                    }
                  }}
                  format="DD/MM/YYYY"
                  placeholder={"dd/mm/yyyy"}
                  className="p-0 w-full border-b border-gray-100"
                  disableDate={"before"}
                  disabled={data.sections?.[idx].is_not_determined}
                />
              </div>
            </div>
            <CheckBox
              label={t('not_determined')}
              primary
              size="md"
              checked={data?.sections?.[idx].is_not_determined}
              onChange={() => {
                if (data?.sections) {
                  data.sections[idx].is_not_determined = !data?.sections[idx].is_not_determined
                  if (data.sections[idx].is_not_determined) {
                    data.sections[idx].end_date = undefined;
                  }
                }
              }}
            />
          </div>
          <button
            onClick={() => handleRemoveRow(TYPE_ADD.SECTION, idx)}
            className="w-7 h-7 flex-none flex items-center justify-center text-gray-500 hover:text-red-300 hover:bg-gray-100 rounded-full">
            <IconBase size={16} icon="delete-outline" color="currentColor" />
          </button>
        </div>
      ))}

      <button
        onClick={() => handleAddRow(TYPE_ADD.SECTION)}
        className="flex items-center gap-1 text-blue-400 outline-none text-lmd"
      >
        <IconBase icon="add-outline" size={16} color="currentColor" />
        <span>{t('add_mining')}</span>
      </button>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex-none text-gray-900 font-medium">{t('mining_policy')}:</div>
      <RadioGroup2
        data={dataMiningPolicyGroupRadio}
        size="medium"
        value={data.policy_type}
        onChange={(value: PROPS_MINING_POLICY_TYPE) => data.policy_type = value}
        className="px-1"
        primary
      />
    </div>
    <div className="flex flex-col gap-2">
      <span className="text-gray-900 font-medium">{t('mining_brokerage_service_fee')}:</span>
      <div className="text-lmd text-gray-700">
        <div className="w-full h-8 font-medium flex items-center bg-gray-50 text-gray-900">
          <div className="flex w-[86px] flex-none px-3">{t('serial_short')}</div>
          <div className="flex w-[34%] flex-none px-3">{t('contract_type')}</div>
          <div className="flex w-[33%] px-3">{t('service_fee')}</div>
          <div className="flex w-[33%] px-3">{t('unit')}</div>
          <div className="w-[60px] flex-none flex justify-end mx-4">

          </div>
        </div>

        {data?.commission_fees && data?.commission_fees?.map((item, index) => (
          <div key={index} className="w-full h-8 flex items-center border-b border-gray-100">
            <div className="flex w-[86px] flex-none px-3">{index + 1}</div>
            <div className="flex w-[34%] flex-none px-3 line-clamp-1">
              <input
                className="outline-none focus:border-b focus:border-blue-300 placeholder:text-lmd placeholder:text-gray-500"
                value={item.contract_type_name}
                placeholder={t('enter_contract_type')!}
                onChange={e => item.contract_type_name = e.target.value}
              />
            </div>
            <div className="flex w-[33%] px-3 line-clamp-1">
              <input
                className="outline-none focus:border-b focus:border-blue-300 placeholder:text-lmd placeholder:text-gray-500"
                value={item.fee}
                placeholder={t('enter_service_fee')!}
                onChange={e => item.fee = onChangeToNumber(e.target.value)}
              />
            </div>
            <div className="flex w-[33%] px-3 line-clamp-1">
              <input
                className="outline-none focus:border-b focus:border-blue-300 placeholder:text-lmd placeholder:text-gray-500"
                value={item.currency}
                placeholder={t('enter_unit')!}
                onChange={e => item.currency = e.target.value}
              />
            </div>
            <div className="w-[60px] flex-none flex justify-end mx-4">
              <button
                onClick={() => handleRemoveRow(TYPE_ADD.SERVICE_FEE, index)}
                className="w-7 h-7 flex-none flex items-center justify-center text-gray-500 hover:text-red-300 hover:bg-gray-100 rounded-full">
                <IconBase size={16} icon="delete-outline" color="currentColor" />
              </button>
            </div>
          </div>

        ))}
        <button
          onClick={() => handleAddRow(TYPE_ADD.SERVICE_FEE)}
          className="flex items-center gap-1 text-blue-400 outline-none text-lmd mt-2">
          <IconBase icon="add-outline" size={16} color="currentColor" />
          <span>{t('add')}</span>
        </button>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex-none text-gray-900 font-medium">{t('payment_of_service_fee')}:</div>
      <RadioGroup2
        value={data.commission_payment_type}
        data={dataServiceFeePaymentGroupRadio}
        size="medium"
        onChange={(value: PROPS_MINING_COMMITSSION_PAYMENT_TYPE) => data.commission_payment_type = value}
        className="px-1"
        primary
      />
    </div>
  </div>
})
