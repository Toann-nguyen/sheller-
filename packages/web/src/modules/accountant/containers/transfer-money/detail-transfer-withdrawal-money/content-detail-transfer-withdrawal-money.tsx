import { Spin } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE } from "core-model";
import { useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isObject } from "web-common";
import { IconBase, ImageView } from "web-components";


interface IProps {
  id: any;
}
export const ContentDetailTransferWithdrawalMoney = observer(({ id }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });

  const { initDataUpdate, data } = useCreateTransferWithdrawalMoneyContext();

  useMemo(() => {
    initDataUpdate(id)
  }, [id])

  const renderReceiverInformation = () => {
    if (data?.receiver_information && isObject(data?.receiver_information)) {
      return (
        <div className="flex flex-col gap-1">
          <span>{t('beneficiary')}:</span>
          <span className="font-medium">{data?.receiver_information?.name}</span>
          <span className="text-lmd text-gray-700">{data?.receiver_information?.type === TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY ? t('tax_code_short') : t('phone_number_short')}: {data?.receiver_information?.phone_number || data?.receiver_information?.tax_code}</span>
          <span className="text-lmd text-gray-700">{t('address')}: {`${data?.receiver_information?.address}, ${data?.receiver_information?.ward}, ${data?.receiver_information?.district}, ${data?.receiver_information?.province}`}</span>
        </div>
      )
    } else {
      return (
        <div className="flex flex-col gap-1">
          <span>{t('beneficiary')}: <span className="font-medium">{t("no_information")}</span></span>
        </div>
      )
    }

  }

  return (
    <>
      {data.code && <div className=" text-lmd p-3 text-gray-900 w-[100%] ">
        <div className="flex flex-col gap-1">
          <span className="text-llg font-medium">#{data.code}</span>
          <span className="text-gray-700">{t('implementer')}: {data?.created_by_name}</span>
          <span className="text-gray-700">{t('transfer_content')}: {data?.content} {data?.expense_sheet?.id && `- #${data?.expense_sheet?.code}`}</span>
          <span className="text-gray-700">{t('amount')}: {currencyFormat(Number(data?.amount))} VNĐ</span>
          <span className="text-gray-700">{t('time')}: {moment(data?.created_at).format('HH:mm DD/MM/YYYY')}</span>
        </div>
        <div className="border-b border-dashed my-4"></div>
        {renderReceiverInformation()}

        <div className="flex flex-row gap-3 my-3">
          <div className="flex flex-col gap-3 border border-gray-[100] rounded-sm px-3 py-2 min-w-[343px] w-1/2">
            <div className="flex items-center gap-2">
              <IconBase icon="bank-outline" size="18px" color={Colors.gray[900]} />
              <span className="text-llg font-medium text-gray-900">{t('money_source')}</span>
            </div>
            <div className="flex flex-row gap-2">
              <ImageView src={data?.source_account?.bank_logo} className="border border-gray-100  px-0.5 py-1 w-[88px] h-[46px] object-cover" />
              <div className="w-full flex flex-col gap-1">
                <span className="text-lmd text-gray-700">{data?.source_account?.owner}</span>
                <span className="text-lmd text-gray-700">{data?.source_account?.number}</span>
                <div className="w-full flex items-center justify-between mt-1">
                  <span className="text-lxs text-gray-500">{data?.source_account?.account_type_name}</span>
                  {data?.source_account_balance_after && <span className="text-lmd text-gray-900 font-medium">{currencyFormat(Number(data?.source_account_balance_after))} {CURRENCY_MONEY.VND}</span>}
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 border border-gray-[100] rounded-sm px-3 py-2 min-w-[343px] w-1/2">
            <div className="flex items-center gap-2">
              <IconBase icon="bankaccountsystem-outline" size="20px" color={Colors.gray[900]} />
              <span className="text-llg font-medium text-gray-900">{t('destination_account')}</span>
            </div>
            <div className="flex flex-row gap-2">
              <ImageView src={data?.destination_account?.bank_logo} className="border border-gray-100  px-0.5 py-1 w-[88px] h-[46px] object-cover" />
              <div className="w-full flex flex-row items-end justify-between">
                <div className="w-full flex flex-col gap-1">
                  <span className="text-lmd text-gray-700">{data?.destination_account?.owner}</span>
                  <span className="text-lmd text-gray-700">{data?.destination_account?.number}</span>
                  <span className="text-lxs text-gray-500 mt-1">{data?.destination_account?.account_type_name}</span>
                </div>
                <IconBase icon="bankaccountsystem-outline" size="48px" color={Colors.green[50]} />
              </div>
            </div>
          </div>

        </div>
      </div>
      }
      {
        !data.code && <div className="w-full items-center justify-center flex h-full">
          <Spin />
        </div >
      }
    </>
  )
});
