import { useManageProductQuoteBillTypesContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { DatePickerCustom, IconBase } from 'web-components';
interface IProps {
}

export const ApproveQuoteScreenHeader = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const { filter, itemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManageProductQuoteBillTypesContext()
    const divRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (isCreateOrUpdate || itemUpdate) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isCreateOrUpdate, itemUpdate])

    return (
        <div>
            {!isCreateOrUpdate &&
                <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('approve_header')}</span>
                    <div className='flex flex-row items-center space-x-4'>
                        <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3'>
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='detail-3' size={'16px'} />
                                <span className='text-md font-normal'>{t('creation_time')}</span>
                            </div>
                            <DatePickerCustom
                                onChange={(start, end) => {
                                    filter!.start = start.format('DD-MM-YYYY');
                                    filter!.end = end.format('DD-MM-YYYY');
                                }}
                                startDate={moment(filter!.start, 'DD-MM-YYYY')}
                                endDate={moment(filter!.end, 'DD-MM-YYYY')}
                            />
                        </div>
                    </div>
                </div>
            }
        </div>
    );
});
