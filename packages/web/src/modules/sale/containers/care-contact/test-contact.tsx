import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { useContactDetailContext } from 'core-modules';
import { ContactAPI } from 'core-server';
import { vi } from 'date-fns/esm/locale';
import moment from 'moment';
import { useMemo, useState } from 'react';
import { Calendar } from 'react-date-range';
import { useTranslation } from "react-i18next";
import { Colors } from 'web-assets';
import { ButtonBase, Toast } from 'web-components';
export const TestContact = () => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'test' });
    const { detail } = useContactDetailContext();
    const [data, setData] = useState<any>([])
    const [dataWithDay, setDataWithDay] = useState<any>();
    const [dataSelect, setDataSelect] = useState<any[]>([]);
    const [notes, setNotes] = useState<any>([]);
    const [activeDate, setActiveDate] = useState<moment.Moment>(moment());

    const getDatas = async () => {
        let res = await ContactAPI.bookingsTestLead(detail?.id)
        if (res.Status)
            setData(res.Data.data);
    }

    useMemo(() => {
        if (detail?.id)
            getDatas()
    }, [detail])

    useMemo(async () => {
        let param = {
            timezone: 'Asia/Ho_Chi_Minh',
            page: 1,
            from: activeDate.startOf('date').utcOffset('+07:00').unix(),
            to: activeDate.endOf('date').utcOffset('+07:00').unix()
        }

        if (activeDate.format('DD/MM/YYYY') === moment().format('DD/MM/YYYY')) {
            param.from = moment().utcOffset("+07:00").unix()
        }

        let res = await ContactAPI.bookingsTest(param)
        if (res.Status && res.Data.data.length > 0) {
            setDataWithDay(res.Data.data[0])
        } else {
            setDataWithDay({
                date: activeDate.format('DD/MM/YYYY'),
                spots: []
            })
        }
    }, [activeDate])

    const onSelectTime = (item) => {
        if (!dataSelect.find(x => x.plan_id === item.plan_id)) {
            setDataSelect([...dataSelect, item])
        } else {
            setDataSelect(dataSelect.filter(x => x.plan_id !== item.plan_id))
        }
    }

    const onSubmit = async () => {
        if (dataSelect.length === 0) {
            Toast(t("error_select_time"), "error");
            return;
        }
        let param = {
            lead_id: detail?.id,
            notes: notes,
            plans: dataSelect,
            test_object: 'lead',
            timezone: 'Asia/Ho_Chi_Minh',
        }
        const res = await ContactAPI.createBookingsTest(param)
        if (res.Status) {
            Toast(t("booking_success"), "success");
            getDatas();
            onClear()
        } else {
            Toast(res.Message, "error");
        }
    }

    const onClear = () => {
        setDataSelect([]);
        setNotes('')
    }

    return <div className="p-3 pb-0 border-b">
        <div className="flex flex-row justify-between">
            <span className="font-medium">{t("info_test")}</span>
            <span>{t("time_zone")}: GMT +07:00 (Việt Nam)</span>
        </div>
        <div className='h-full w-full'>
            <div>
                <span className="font-medium">{t("select_time")}</span>
                <div className='border p-3'>
                    <div className='flex flex-row w-full flex-1'>
                        <span className='w-1/6'>{t("history")}</span>
                        <span className='w-1/6'>{t("status")}</span>
                        <span className='w-1/6'>{t("test_result")}</span>
                        <span className='w-3/6'>{t("basic_information")}</span>
                    </div>
                    <div className='flex flex-col space-y-2 py-2'>
                        {data.map((item) =>
                            <div className='flex flex-row w-full flex-1'>
                                <span className='w-1/6'>{moment(item.start_time, 'YYYY-MM-DD HH:mm:ss').format('HH:mm')} - {moment(item.end_time, 'YYYY-MM-DD HH:mm:ss').format('HH:mm')} {moment(item.start_time, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</span>
                                <span className='w-1/6'>{item.status_title}</span>
                                <span className='w-1/6'>{item.test_status_title}</span>
                                <span className='w-3/6'>{item.notes}</span>
                            </div>
                        )}
                        {data.length === 0 &&
                            <span className='text-center py-2 text-gray-500'>{t("test_not_found")}</span>
                        }
                    </div>
                </div>
            </div>
        </div>
        {checkPermission(GroupCodeKey.bookingtest)?.find(x => x === PermissionShortKey.add) &&
            <>
                <div className='flex flex-row justify-center space-x-8 p-4'>
                    <div className='border rounded'>
                        <Calendar onChange={item => { setActiveDate(moment(item)) }}
                            locale={vi}
                            date={new Date(activeDate.valueOf())}
                        />
                    </div>
                    <div className='flex flex-col flex-none w-[230px] h-[320px] border p-3 space-y-2 overflow-hidden'>
                        <span className='text-xs'>{t("select_range_date")}: <span className='font-medium'>{moment(activeDate).format('DD/MM/YYYY')}</span></span>
                        <div className=' flex flex-col h-full w-full overflow-y-auto'>
                            {dataWithDay?.spots.map((obj) =>
                                <button
                                    onClick={() => {
                                        onSelectTime(obj)
                                    }}
                                    style={{
                                        padding: 4, borderRadius: 8, borderWidth: 1, borderColor: 'gray', margin: 4,
                                        backgroundColor: dataSelect.find(x => x.plan_id === obj.plan_id) ? Colors.blue[600] : '#fff'
                                    }}>
                                    <span style={{ color: dataSelect.find(x => x.plan_id === obj.plan_id) ? "#fff" : "black" }}>{moment(obj.start_time).format('HH:mm')} ({obj.slot})</span>
                                </button>
                            )}
                            {dataWithDay?.spots.length === 0 &&
                                <span className='text-gray-500 text-xs'>{t("data_not_found")}</span>
                            }
                        </div>
                    </div>
                </div>

                <div className='flex flex-col'>
                    <span className='font-medium'>{t("basic_information")}</span>
                    <textarea
                        onChange={(e) => setNotes(e.target.value)}
                        value={notes}
                        className='focus:outline-none border rounded p-2'
                    />
                </div>
                <div className='flex justify-end py-2 border-t mt-4'>
                    <ButtonBase label={t("booking")!}
                        template='ActionBlue'
                        size='xs'
                        onClick={onSubmit}
                    />
                </div>
            </>
        }
    </div>
}