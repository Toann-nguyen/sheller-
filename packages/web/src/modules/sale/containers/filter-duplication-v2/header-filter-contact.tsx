
import { useManagementDuplicationContactContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
}

export const HeaderDuplicationContact = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('filter-contact');
    const { filter } = useManagementDuplicationContactContext()
    return (
        <div>
            <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                <div className='flex flex-row space-x-4'>
                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='sort-outline' size={'16px'} />
                        <span className='text-md font-normal'>{t('create_at')}</span>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter!.types[0].start = start.format('YYYY-MM-DD');
                            filter!.types[0].end = end.format('YYYY-MM-DD');
                        }}
                        startDate={moment(filter!.types[0].start)}
                        endDate={moment(filter!.types[0].end)}
                    />
                </div>

            </div>
        </div>
    );
});

