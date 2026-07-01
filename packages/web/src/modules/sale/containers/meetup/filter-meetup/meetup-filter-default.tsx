import classNames from 'classnames';
import { LIST_CARE_TYPE, ListMeetupContext, ListMeetupContextType, useManagementMeetupContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DatePickerAnt, IconBase } from 'web-components';
import { FilterSelectContact } from './filter-select-contact';
import { FilterSelectCustomer } from './filter-select-customer';

export const MeetupFilterDefault = observer(({ type, activeIndex }) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const { filter, onRefresh, setFilter, isShowFilter, } = useContext(ListMeetupContext) as ListMeetupContextType;
    const managerContext = useManagementMeetupContext();
    const dataStatus = [
        {
            id: 0,
            name: t("not_care"),
        },
        {
            id: 1,
            name: t("care_success"),
        }
    ]
    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
        }
        onRefresh();
    }

    useEffect(() => {
        if (activeIndex === LIST_CARE_TYPE.TYPE_UPCOMING) {
            managerContext.filter!.start = moment()
            managerContext.filter!.end = moment().add(1, 'months')
        } else if (activeIndex === LIST_CARE_TYPE.TYPE_PASSED) {
            managerContext.filter!.start = moment().add(-1, 'months')
            managerContext.filter!.end = moment()
        } else {
            managerContext.filter!.start = moment().add(-1, 'months')
            managerContext.filter!.end = moment()
        }
    }, [activeIndex]);
    const disableDateStart = () => {
        if (activeIndex === LIST_CARE_TYPE.TYPE_UPCOMING) {
            return 'after'
        } else if (activeIndex === LIST_CARE_TYPE.TYPE_PASSED) {
            return 'before'
        }
        return undefined
    }
    const disableDateEnd = () => {
        if (activeIndex === LIST_CARE_TYPE.TYPE_UPCOMING) {
            return 'before'
        } else if (activeIndex === LIST_CARE_TYPE.TYPE_PASSED) {
            return 'after'
        }
        return undefined
    }
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <div className='flex flex-row items-center mb-2 space-x-1'>

                        {dataStatus.map((item, index) => (
                            <button
                                key={index}
                                className={classNames(
                                    'flex items-center justify-center py-1 px-[10px] rounded-full',
                                    { 'bg-gray-100 ': !filter.status?.includes(item.id) },
                                    { 'bg-blue-50 ': filter.status?.includes(item.id) },
                                    { 'bg-red-50': filter.status?.includes(0) && item.id === 0 }
                                )}
                                onClick={() => {
                                    onSelectStatus(item)
                                }}
                            >
                                <span
                                    className={classNames(
                                        'text-lmd text-blue-600',
                                        { 'text-gray-500': !filter.status?.includes(item.id) },
                                        { 'text-blue-600 font-medium': filter.status?.includes(item.id) },
                                        { 'text-red-300 font-medium': filter.status?.includes(0) && item.id === 0 }
                                    )}
                                >
                                    {item.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('time')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    <span>{t("from")}</span>
                    <DatePickerAnt
                        onChange={(date) => {
                            managerContext.filter!.start = date;
                            onRefresh();
                        }}
                        format='DD/MM/YYYY'
                        value={managerContext.filter!.start ? moment(managerContext.filter!.start, "YYYY-MM-DD HH:mm:ss") : undefined}
                        className="p-0"
                        maximumDate={moment(managerContext.filter!.end)}
                    />
                    <span>{t("to")}</span>
                    <DatePickerAnt
                        onChange={(date) => {
                            managerContext.filter!.end = date;
                            onRefresh();
                        }}
                        clearIcon={true}
                        format='DD/MM/YYYY'
                        value={managerContext.filter!.end ? moment(managerContext.filter!.end, "YYYY-MM-DD HH:mm:ss") : undefined}
                        minimumDate={moment().startOf('date')}
                        className="p-0"
                    />
                </div>
            </div>
            {isShowFilter &&
                <>

                    <div className='flex flex-row items-center mb-2'>
                        <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('contact')}:</span>
                        <div className='flex flex-row items-center space-x-2'>
                            <FilterSelectContact />
                        </div>
                    </div>
                    <div className='flex flex-row items-center mb-2'>
                        <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('customer')}:</span>
                        <div className='flex flex-row items-center space-x-2'>
                            <FilterSelectCustomer />
                        </div>
                    </div>
                </>
            }
        </div>
    );
});
