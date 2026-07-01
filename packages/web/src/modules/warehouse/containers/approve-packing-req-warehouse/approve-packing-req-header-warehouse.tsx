
import { useManagementPackingRequirementsWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
}

export const ApprovePackingReqWarehouseHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('approve-packing-req');
    const { filter } = useManagementPackingRequirementsWarehousesContext()
    return (
        <div>
            <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                <div className='flex flex-row space-x-4'>
                    <div className='flex flex-row space-x-4'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='sort-outline' size={'16px'} />
                            <span className='text-md font-normal'>{t('created_at')}</span>
                        </div>
                        <DatePickerCustom
                            onChange={(start, end) => {
                                filter!.start = start;
                                filter!.end = end;
                            }}
                            startDate={moment(filter?.start)}
                            endDate={moment(filter?.end)}
                        />
                    </div>
                </div>

            </div>
        </div>
    );
});

