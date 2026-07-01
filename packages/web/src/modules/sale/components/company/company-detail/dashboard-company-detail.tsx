import { currencyFormat, formatMoney } from 'core-common';
import { useCompanyDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
}

export const DashboardCompanyDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { dataCompanyDetailSumary, dataDebtCompanyDetail } = useCompanyDetailContext();
    return (
        <div className='flex flex-row w-full px-3 pt-3 gap-x-3'>
            <div className='flex flex-row gap-x-3 flex-none'>
                <div className='w-[100px] h-[100px] rounded flex flex-col bg-green-50 p-3 space-y-1'>
                    <IconBase icon='contract-outline' size={28} color={Colors.green[500]} />
                    <span className='text-lmd text-gray-500'>{t("contract")}</span>
                    <span className='text-llg font-medium text-gray-900'>{dataCompanyDetailSumary?.active_contract || 0}</span>
                </div>
                <div className='w-[100px] h-[100px] rounded flex flex-col bg-blue-50 p-3 space-y-1'>
                    <IconBase icon='bill-outline' size={28} color={Colors.blue[600]} />
                    <span className='text-lmd text-gray-500'>{t("order")}</span>
                    <span className='text-llg font-medium text-gray-900'>{dataCompanyDetailSumary?.total_order || 0}</span>
                </div>
                <div className='w-[100px] h-[100px] rounded flex flex-col bg-yellow-50 p-3 space-y-1'>
                    <IconBase icon='income-outline' size={28} color={Colors.yellow[300]} />
                    <span className='text-lmd text-gray-500'>{t("revenue")}</span>
                    <span className='text-llg font-medium text-gray-900'>{formatMoney(dataCompanyDetailSumary?.revenue || 0) || 0}</span>
                </div>
                <div className='w-[100px] h-[100px] rounded flex flex-col bg-orange-50 p-3 space-y-1'>
                    <IconBase icon='debt-outline' size={28} color={Colors.orange[400]} />
                    <span className='text-lmd text-gray-500'>{t("still_debt")}</span>
                    <span className='text-llg font-medium text-gray-900'>{formatMoney(dataCompanyDetailSumary?.outstanding_debt || 0) || 0} </span>
                </div>
            </div>
            <div className='space-y-2.5 w-full'>
                <div className='flex flex-row justify-between items-center'>
                    <span className='font-medium text-lmd'>{t("debt")}</span>
                    <span className='text-blue-400 text-lmd'>{t("more_payment")}</span>
                </div>
                <div className='border flex flex-col'>
                    <div className='border-b flex flex-row h-9'>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{t("not_payment_date")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>0-30 {t("day")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>31-60 {t("day")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>61-90 {t("day")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>91-120 {t("day")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>121-150 {t("day")}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{`>151 ${t("day")}`}</span>
                        </div>
                    </div>
                    <div className='flex flex-row h-9'>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.totalDebt)} </span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debt0To30)} </span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debt121To150)}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debt61To90)}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debt91To120)}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debt121To150)}</span>
                        </div>
                        <div className='w-1/6 flex justify-center items-center'>
                            <span className='text-xs'>{currencyFormat(dataDebtCompanyDetail?.debtOver150)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});
