import { useApprovePaymentOrderContext } from 'core-modules';
import { useTranslation } from 'react-i18next';
interface IProps {
}

export const ApprovePaymentOrderheader = (({ }: IProps) => {
    const [t, i18n, ready] = useTranslation("payment-order");
    const { filter, onRefresh } = useApprovePaymentOrderContext();

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('approve_payment_order')}</span>
            <div className='flex flex-row space-x-4'>
                {/* <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='sort-outline' size={'16px'} />
                    <span className='text-md font-normal'>{t('creation_date')}</span>
                    <IconBase icon='arrowdown' size={'16px'} />
                </div> */}
                {/* <DatePickerCustom
                    onChange={(start, end) => {
                        filter.types[0].start = start.format('DD-MM-YYYY');
                        filter.types[0].end = end.format('DD-MM-YYYY');
                        onRefresh();
                    }}
                    startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                    endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                /> */}
            </div>
        </div>
    );
});
