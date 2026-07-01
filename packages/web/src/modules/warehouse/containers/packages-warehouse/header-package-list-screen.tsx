import { PackagesWarehosueContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
    context: any
}

export const PackagesWarehosueHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'package_lists' });
    const { filter, onRefresh } = useContext(props.context) as PackagesWarehosueContextType;

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('package_lists')}</span>
            <div className='flex flex-row p-1 space-x-4 bg-gray-50'>
                <div className='flex flex-row items-center space-x-1'>
                    <IconBase icon='sort-outline' size={'16px'} />
                    <span className='text-md font-normal'>{t('create_at')}</span>
                </div>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter.types[0].start = start.format('DD-MM-YYYY');
                        filter.types[0].end = end.format('DD-MM-YYYY');
                        onRefresh();
                    }}
                    startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                    endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                />
            </div>
        </div>
    );
});
