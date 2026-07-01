import { CompanyContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any;
}

export const CompanyHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'list' });
    const { setCreate, filter, onRefresh } = useContext(props.context) as CompanyContextType;
    return (
        <div className='w-full flex flex-row justify-between px-3 h-12 flex-none border-b border-gray-100 items-center '>
            <span className='font-[500] text-llg'>{t('title')}</span>
            <div className='flex flex-row space-x-4 items-center'>
                {/* <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>

                    <div className='flex flex-row items-center space-x-1'>
                        <IconBase icon='detail-3' size={'16px'} />
                        <span className='text-md font-normal'>{t('date_import')}</span>
                    </div>
                    <DatePickerCustom
                        onChange={(start, end) => {
                            filter!.start_date = start.format('YYYY-MM-DD');
                            filter!.end_date = end.format('YYYY-MM-DD');
                            onRefresh();
                        }}
                        startDate={moment(filter?.start_date)}
                        endDate={moment(filter?.end_date)}
                    />

                </div> */}
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new')!}
                    size='xs'
                    type='button'
                    template='ActionBlueOutline'
                    onClick={() => setCreate(true)}
                />
            </div>
        </div>
    );
});
