import { Dropdown, TimePicker } from "antd";
import classNames from "classnames";
import dayjs from 'dayjs';
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { Calendar } from "react-date-range";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
interface IProps {
    children?: React.ReactNode;
    date?: moment.Moment;
    time?: string;
    onChange?: (value: moment.Moment) => void;
}
export const SelectDateCustomTime = observer(({ onChange, children, date }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [dateValue, setDateValue] = useState<Date>(date ? new Date(date?.valueOf()) : new Date());
    const [timeValue, setTimeValue] = useState<Date | undefined>(date ? new Date(date?.valueOf()) : undefined);

    const onConfirm = () => {
        let value = moment(dateValue);
        if (timeValue) {
            value.set('hours', timeValue.getHours())
            value.set('minutes', timeValue.getMinutes())
        }
        onChange && onChange(value);
        setActiveDropdonw(false);
    }

    const renderDropdown = () => {
        return <div className="flex flex-col shadow-lg rounded bg-white">
            <Calendar
                showPreview
                displayMode="date"
                date={dateValue}
                onChange={(value) => {
                    setDateValue(value);
                }}
            />
            <div className="flex flex-row space-x-1 items-center px-3">
                <span className="flex-none text-gray-700">{t('datetime')}: </span>
                <div>
                    <TimePicker
                        onChange={(value) => {
                            setTimeValue(new Date(value!.toString()))
                        }}
                        format={"HH:mm"}
                        value={timeValue ? dayjs(timeValue) : undefined}
                        minuteStep={15}
                        suffixIcon={null}
                        clearIcon={false}
                        placeholder="00:00"
                        className={classNames(`border-0 w-12 px-1`)}
                    />
                </div>
            </div>
            <div className="flex flex-row p-3 justify-end items-end">
                <ButtonBase template="ActionBlue" size="xxs" label={t("confirm")!}
                    onClick={onConfirm}
                />
            </div>
        </div>
    }

    return (<Dropdown
        overlayStyle={{ zIndex: 99999 }}
        placement='bottomRight'
        trigger={['click']}
        dropdownRender={() => renderDropdown()}
        open={isActiveDropdonw}
        onOpenChange={(value) => {
            setActiveDropdonw(value)
        }}
    >
        <div onClick={() => setActiveDropdonw(true)}>
            {children}
        </div>
    </Dropdown >
    );
})



