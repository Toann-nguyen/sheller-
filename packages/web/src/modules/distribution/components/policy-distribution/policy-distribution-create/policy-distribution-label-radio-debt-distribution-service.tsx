import { PolicyDistributionCreateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {}

export const PolicyDistributionLabelRadioDistributionService = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { data } = useContext(PolicyDistributionCreateContext);
    return (
        <div className='flex flex-row space-x-1'>
            <span className='text-gray-900'>{t('pay')}</span>
            <input
                type='number'
                placeholder='0'
                className='w-10 text-center border-b outline-none text-gray-900'
                value={data.distributionService.debt.payWhenOrdering}
                onChange={(e) => {
                    data.distributionService.debt.payWhenOrdering = e.target.value;
                    data.distributionService.debt.payUponReceipt = (100 - Number(e.target.value)).toString();
                }}
                min={0}
                max={100}
            />
            <span className='text-gray-900'> % {t('when_ordering')},</span>
            <input
                type='number'
                placeholder='0'
                className='w-10 text-center border-b outline-none text-gray-900'
                value={data.distributionService.debt.payUponReceipt}
                onChange={(e) => {
                    data.distributionService.debt.payUponReceipt = e.target.value;
                    data.distributionService.debt.payWhenOrdering = (100 - Number(e.target.value)).toString();
                }}
                min={0}
                max={100}
            />
            <span className='text-gray-900'> % {t('upon_receipt')}</span>
        </div>
    );
});
