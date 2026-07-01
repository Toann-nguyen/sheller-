import { ShippingAccountContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, DatePickerCustom } from 'web-components';
interface IProps {
    context: any;
}

export const ShippingHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping');
    const { setCreate, filter, onRefresh } = useContext(props.context) as ShippingAccountContextType;

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('header')}</span>
            <div className='flex flex-row space-x-4'>
                <DatePickerCustom
                    onChange={(start, end) => {
                        filter.types[0].start = start.format('DD-MM-YYYY');
                        filter.types[0].end = end.format('DD-MM-YYYY');
                        onRefresh();
                    }}
                    startDate={moment(filter.types[0].start, 'DD-MM-YYYY')}
                    endDate={moment(filter.types[0].end, 'DD-MM-YYYY')}
                />
                <ButtonBase
                    template='ActionBlueOutline'
                    iconLeft='add-outline'
                    label={t('create') || ''}
                    size='xs'
                    onClick={() => {
                        setCreate(true);
                    }}
                />
            </div>
        </div>
    );
});
