import { Modal } from 'antd';
import { useMeetupDetail } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DatePickerAnt, IconBase } from 'web-components';
import { ModalEditMeetup } from './modal-edit-meetup/modal-edit-meetup';
import { ModalSelectTime } from './modal-select-time/modal-select-time';

export const SelectTime = observer(() => {
    const { data, updateTimeMeetup } = useMeetupDetail();
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const [openModal, setOpenModal] = useState(false);
    const [openTimeModal, setOpenTimeModal] = useState(false)
    const renderCustomValueDisplay = (originPanel) => {
        return <div {...originPanel} className='border-none py-1'>{originPanel.value}</div>
    };

    const minTime = moment(data!.startTime);

    const disabledHours = () => {
        const hours: any = [];
        for (let i = 0; i < 24; i++) {
            if (i < minTime.hours()) {
                hours.push(i);
            }
        }
        return hours;
    };

    const disabledMinutes = (selectedHour) => {
        if (selectedHour === minTime.hours()) {
            const minutes: any = [];
            for (let i = 0; i < 60; i++) {
                if (i < minTime.minutes()) {
                    minutes.push(i);
                }
            }
            return minutes;
        }
        return [];
    };
    const onCheckOpenModal = () => {
        if (data.repeat_type! > 0 && !data.status) {
            setOpenModal(true)
        }

    }
    const onSaveTime = async () => {
        data.type_meetup = 1;
        updateTimeMeetup()
    }

    return (
        <div className="mt-3 space-y-2 flex flex-col">
            <span className="font-medium text-llg text-gray-900">{t("time")}</span>
            {moment(data.startTime).format("DD/MM/YYYY") !== moment(data.endTime).format("DD/MM/YYYY") &&
                <div className='flex flex-col'>
                    <span>{moment(data.startTime).format("DD/MM/YYYY")} - {moment(data.endTime).format("DD/MM/YYYY")}</span>
                    <span className='text-orange-400'>{t("time_range_error")}</span>
                </div>
            }
            <div className=' flex flex-row gap-x-1 items-center'>
                {!moment(data.startTime).isValid() || !moment(data.endTime).isValid() ?
                    <button
                        onClick={() => setOpenTimeModal(true)}
                        className=' flex flex-row items-center'>
                        <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                        <div className=' w-[100px] border-b self-end' />
                        <div className='w-6 justify-center items-center flex'>
                            <span className=' w-[3px] h-1 rounded-full bg-black'></span>
                        </div>
                        <span className='text-black'>{t("from")}:</span>
                        <div className=' text-gray-300 border-b px-3'> 00:00 </div>
                        <span className='text-black'>{t("to")}:</span>
                        <div className=' text-gray-300 border-b px-3'> 00:00 </div>
                    </button> : (
                        <button
                            className='items-center flex flex-row space-x-2 mt-2 group'>
                            <div className='flex flex-row space-x-2 items-center'>
                                <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                                <DatePickerAnt
                                    picker={"date"}
                                    format={"DD/MM/YYYY"}
                                    onChange={(value: any) => {
                                        data!.date = moment(value);
                                        updateTimeMeetup()
                                    }}
                                    minimumDate={moment().add(-1, 'day')}
                                    value={data!.date}
                                    className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[80px] py-0 bg-transparent'
                                // inputRender={renderCustomValueDisplay}
                                />
                            </div>
                            <div className='w-6 justify-center items-center flex'>
                                -
                            </div>
                            <div className='flex flex-row space-x-2'
                                onClick={() => onCheckOpenModal()}>
                                <span className='text-black'>{t("from")}:</span>
                                <div className='' onClick={(e) => e.stopPropagation()}>
                                    <DatePickerAnt
                                        picker={"time"}
                                        format={"HH:mm"}
                                        minuteStep={15}
                                        disabled={data.repeat_type! > 0 ? true : false}
                                        onChange={(value: any) => {
                                            data!.startTime = moment(value);
                                            onSaveTime()
                                        }}
                                        value={moment(data!.startTime)}
                                        placeholder={t('time')!}
                                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                                    // inputRender={renderCustomValueDisplay}
                                    />
                                </div>

                                <span className='text-black'>{t("to")}:</span>
                                <div className='' onClick={(e) => e.stopPropagation()}>
                                    <DatePickerAnt
                                        picker={"time"}
                                        format={"HH:mm"}
                                        minuteStep={15}
                                        disabled={data.repeat_type! > 0 && true}
                                        onChange={(value: any) => {
                                            data!.endTime = moment(value);
                                            onSaveTime()
                                        }}
                                        disabledHours={disabledHours}
                                        disabledMinutes={disabledMinutes}
                                        value={moment(data!.endTime)}
                                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                                    // inputRender={renderCustomValueDisplay}
                                    />
                                </div>
                            </div>
                        </button>
                    )

                }

                {data.repeat_type! > 0 &&
                    <button
                        onClick={() => onCheckOpenModal()}
                        className='self-center text-red-300 flex flex-row gap-x-1 items-center border border-red-300 rounded-full px-2.5 py-0.5' >
                        <span>{t("repeat")}</span>
                    </button>}
            </div>
            {data.err_time
                && <span className=' text-red-300'>
                    {t("err_date")}
                </span>}
            <Modal
                open={openModal}
                className='ant-edit-meetup'
                footer={null}
                closeIcon={false}
                closable={false}
            >
                <ModalEditMeetup onCloseModal={(value) => setOpenModal(value)} />
            </Modal>
            <Modal
                open={openTimeModal}
                className='ant-time'
                footer={null}
                closeIcon={false}
            >
                <ModalSelectTime onCloseModal={(value) => setOpenTimeModal(value)} />
            </Modal>

        </div>


    );
});