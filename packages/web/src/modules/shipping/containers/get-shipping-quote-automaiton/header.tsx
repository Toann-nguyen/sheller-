import { ShippingQuoteAutomationsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
    context: any
}

export const PackageCallAutoScreenHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    const { filter, onRefresh } = useContext(props.context) as ShippingQuoteAutomationsContextType
    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('get_price_auto')}</span>
            <div className='flex flex-row space-x-4 items-center'>
                <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <span className='text-md font-normal'>{t('date_import')}</span>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter!.types[0].start = start.format('DD-MM-YYYY');
                            filter!.types[0].end = end.format('DD-MM-YYYY');
                            onRefresh()
                        }}
                        startDate={moment(filter!.types[0].start, 'DD-MM-YYYY')}
                        endDate={moment(filter!.types[0].end, 'DD-MM-YYYY')}
                    />
                </div>
            </div>
        </div>
    );
});
