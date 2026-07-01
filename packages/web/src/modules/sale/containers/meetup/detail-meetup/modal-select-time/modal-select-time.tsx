import { useMeetupDetail } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, DatePickerAnt, IconBase } from "web-components";
import './modal-select-time.css';
interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalSelectTime = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("meet-up", { keyPrefix: "detail" });
    const { data, updateTimeMeetup } = useMeetupDetail();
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
    const onSaveTime = () => {
        data.type_meetup = 1;
        updateTimeMeetup()
    }
    const onSave = () => {
        if (!moment(data.startTime).isValid()) {
            data.startTime = moment();
        }
        if (!moment(data.endTime).isValid()) {
            data.endTime = moment();
        }
        onCloseModal(false);
        onSaveTime();
    }

    return <div className=" flex flex-col">
        <span className=" text-lxl font-medium px-4 py-3">
            {t("select_time")}
        </span>
        <button
            className=' pt-6 pb-10 px-4 border-b items-center flex flex-row space-x-2 mt-2 group'>
            <div className='flex flex-row space-x-2 items-center'>
                <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                <DatePickerAnt
                    picker={"date"}
                    format={"DD/MM/YYYY"}
                    onChange={(value: any) => {
                        data!.startTime = moment(value);
                    }}
                    minimumDate={moment().add(-1, 'day')}
                    value={data!.startTime && moment(data.startTime).isValid() ? data!.startTime : moment()}
                    // value={dayjs(data!.startTime?.format("YYYY-MM-DDTHH:mm:ss"))}
                    className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[80px] py-0 bg-transparent'
                // inputRender={renderCustomValueDisplay}
                />
            </div>
            <div className='w-6 justify-center items-center flex'>
                -
            </div>
            <div className='flex flex-row space-x-2'>
                <span className='text-black'>{t("from")}:</span>
                <div className='' onClick={(e) => e.stopPropagation()}>
                    <DatePickerAnt
                        picker={"time"}
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value: any) => {
                            data!.startTime = moment(value);
                        }}
                        value={data.startTime && moment(data.startTime).isValid() ? data.startTime : moment()}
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
                        onChange={(value: any) => {
                            data!.endTime = moment(value);
                        }}
                        disabledHours={disabledHours}
                        disabledMinutes={disabledMinutes}
                        value={data.endTime && moment(data.endTime).isValid() ? data.endTime : moment()}
                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                </div>
            </div>
        </button>
        <div className=" px-3 py-2.5 flex flex-row justify-end items-center">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("cancle")!} size="xs" />
            <ButtonBase
                onClick={onSave}
                iconLeft="save"
                label={t("save_and_continue")!} template="ActionBlue" size="xs" />
        </div>
    </div>
})