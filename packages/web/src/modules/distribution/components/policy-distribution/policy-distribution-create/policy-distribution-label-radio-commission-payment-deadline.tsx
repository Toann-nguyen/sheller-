import { PolicyDistributionCreateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

interface IProps {}

export const PolicyDistributionLabelRadioCommissionPaymentDeadline = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { data } = useContext(PolicyDistributionCreateContext);

    return (
        <div className='flex flex-row space-x-1'>
            <span>{t('as_soon_as_the_order_is_received')}</span>
            <input
                type='number'
                placeholder='0'
                className='w-10 text-center border-b outline-none text-gray-700'
                value={data.brokerageServices.commissionDeadline.days}
                onChange={(e) => {
                    data.brokerageServices.commissionDeadline.days = e.target.value;
                }}
                min={0}
            />
            <span>{t('day')}</span>
        </div>
    );
});
