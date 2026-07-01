import { useMeetupDetail } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, DatePickerAnt, RadioGroup, Toast } from "web-components";
import './modal-edit-meetup.css';
interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalEditMeetup = observer(({ onCloseModal }: IProps) => {
    const { data, updateTimeMeetup } = useMeetupDetail();
    const [t, i18n, ready] = useTranslation("meet-up", { keyPrefix: "detail" });
    const dataRadio = [
        { value: 1, label: t("check1") },
        { value: 2, label: t("check2") },
        { value: 3, label: t("check3") },
    ];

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
    const onSave = async () => {
        showLoading();
        let res = await updateTimeMeetup();
        if (res.Status) {
            onCloseModal(false)
            Toast(t("update_success"), "success");
        } else {
            Toast(res.Message, "error");
        }
        hideLoading();

    }

    return <div className=" flex flex-col">
        <span className=" text-llg font-medium px-4 py-3">
            {t("edit_meetup")}
        </span>
        <div className=" py-2 px-[9px]">
            <RadioGroup
                size="xs"
                vertical
                primary
                data={dataRadio}
                onChange={(e) => data.type_meetup = e}
                value={data.type_meetup}
            />
        </div>
        <div className="flex flex-col p-4  border-b">
            <span className="text-llg font-medium">{t("time")}</span>
            <div
                className='flex flex-row space-x-2 mt-2 group'>
                <div className='flex flex-row space-x-2'>
                    <span className='text-black'>{t("from")}:</span>
                    <DatePickerAnt
                        picker={"time"}
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value: any) => {
                            data!.startTime = moment(value);

                        }}
                        value={moment(data!.startTime)}
                        placeholder={t('time')!}
                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                    <span className='text-black'>{t("to")}:</span>
                    <DatePickerAnt
                        picker={"time"}
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value: any) => {
                            data!.endTime = moment(value);
                        }}
                        disabledHours={disabledHours}
                        disabledMinutes={disabledMinutes}
                        value={moment(data!.endTime)}
                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-0.5 rounded-none w-[45px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                </div>
            </div>

        </div>
        <div className=" flex flex-row justify-end px-3 py-2.5 gap-x-2">
            <ButtonBase
                label={t("cancle")!}
                size={"small"}
                onClick={() => onCloseModal(false)}
            />
            <ButtonBase
                onClick={onSave}
                iconLeft="save"
                label={t("done")!}
                size={"small"}
                template="ActionBlue" />
        </div>
    </div>
})