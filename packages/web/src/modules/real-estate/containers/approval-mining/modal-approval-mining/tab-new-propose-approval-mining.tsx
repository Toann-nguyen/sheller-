import { DATA_SERVICE_FEE_PAYMENT_GROUP } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const TabNewProposeApprovalMining = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
          <span className="text-[8px] leading-[8px] font-semibold">C</span>
        </div>
      case 2:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
          <span className="text-[8px] leading-[8px] font-semibold">R</span>
        </div>
      default:
        return undefined
    }
  }

  const dataMiningPolicyGroupRadio = [
    {
      value: 1,
      label: <div className=" text-gray-500 flex items-center gap-1">
        {renderIcon(1)}
        <span>{t('official_deposit')}</span>
      </div>
    },
    {
      value: 2,
      label: <div className="text-gray-500 flex items-center gap-1">
        {renderIcon(2)}
        <span>{t('register_to_wait')}</span>
      </div>
    },
  ]

  const dataServiceFeePaymentGroupRadio = [
    {
      value: DATA_SERVICE_FEE_PAYMENT_GROUP.PAYMENT_END_MINING,
      label: t('payment_at_the_end_of_the_mining_period')
    },
    {
      value: DATA_SERVICE_FEE_PAYMENT_GROUP.PAYMENT_AFTER_SIGN_CONTACT,
      label: t('payment_immediately_after_the_customer_signs_the_contract')
    },
    {
      value: DATA_SERVICE_FEE_PAYMENT_GROUP.OTHER,
      label: t('other')
    }
  ]


  return <div className="w-full h-full flex flex-col overflow-y-auto gap-4 p-4 text-lmd text-gray-700">
    <div className="flex flex-none flex-col gap-2">
      <span className="text-gray-900 font-medium">{t("expected")}</span>
      <div className="w-full h-10 px-4 flex items-center gap-4 bg-gray-50">
        <span className="font-medium text-gray-900">Đợt 1</span>
        <div className="flex gap-2 items-center px-6">
          <span className="flex-none">{t("start")}:</span>
          <span>01/10/2024</span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="flex-none">{t("end")}:</span>
          <span>01/10/2024</span>
        </div>
      </div>
      <div className="w-full h-10 px-4 flex items-center gap-4 bg-gray-50">
        <span className="font-medium text-gray-900">Đợt 2</span>
        <div className="flex gap-2 items-center px-6">
          <span className="flex-none">{t("start")}:</span>
          <span>01/10/2024</span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="flex-none">{t("end")}:</span>
          <span>Chưa xác định</span>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex-none text-gray-900 font-medium">{t('mining_policy')}:</div>
      <span>Đặt cọc chính thức</span>
    </div>
    <div className="flex flex-col gap-2">
      <span className="text-gray-900 font-medium">{t('mining_brokerage_service_fee')}:</span>
      <div className="text-lmd text-gray-700">
        <div className="w-full h-8 font-medium flex items-center bg-gray-50 text-gray-900">
          <div className="flex w-[86px] flex-none px-3">{t('serial_short')}</div>
          <div className="flex w-[261px] flex-none px-3">{t('contract_type')}</div>
          <div className="flex w-[260px] px-3">{t('service_fee')}</div>
          <div className="flex w-[261px] px-3">{t('unit')}</div>
        </div>

        {[1, 2, 3].map((item, index) => (
          <div key={index} className="w-full h-8 flex items-center border-b border-gray-100">
            <div className="flex w-[86px] flex-none px-3">{index + 1}</div>
            <div className="flex w-[261px] flex-none px-3 line-clamp-1">Hợp đồng 6 tháng</div>
            <div className="flex w-[260px] px-3 line-clamp-1">50%</div>
            <div className="flex w-[261px] px-3 line-clamp-1">
              Doanh thu 6 tháng
            </div>
          </div>

        ))}
      </div>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex-none text-gray-900 font-medium">{t('payment_of_service_fee')}:</div>
      <span>Thanh toán vào cuối kỳ khai thác /  Có cam kết khai thác</span>
    </div>
  </div>
})
