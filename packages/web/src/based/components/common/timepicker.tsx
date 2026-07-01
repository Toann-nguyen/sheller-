import { TimePicker } from "antd";
import classNames from "classnames";
import dayjs from 'dayjs';
import moment from "moment";

interface IProps {
    value?: moment.Moment
    minuteStep?: any
    onChange?: (value?: moment.Moment) => void
    format: string
    placeholder?: string
    className?: string;
    minimumDate?: moment.Moment;
    maximumDate?: moment.Moment;
    disabled?: boolean;
    needConfirm?: boolean;
}
export const TimePickerAnt = ({ needConfirm, minuteStep, minimumDate, maximumDate, value, onChange, format, placeholder, className, disabled }: IProps) => {
    const range = (start: number, end: number) => Array.from({ length: end - start }, (_, i) => i + start);

    const disabledDateTimeBefore = () => {
        const disabledHours = () => {
            if (minimumDate) {
                return range(0, minimumDate.hour());
            }
            return [];
        };

        const disabledMinutes = (selectedHour: number) => {
            if (minimumDate && selectedHour === minimumDate.hour()) {
                return range(0, minimumDate.minute());
            }
            return [];
        };

        return {
            disabledHours,
            disabledMinutes,
        };
    };

    const disabledDateTimeAfter = () => {
        const disabledHours = () => {
            if (maximumDate) {
                return range(maximumDate.hour() + 1, 24);
            }
            return [];
        };

        const disabledMinutes = (selectedHour: number) => {
            if (maximumDate && selectedHour === maximumDate.hour()) {
                return range(maximumDate.minute() + 1, 60);
            }
            return [];
        };

        return {
            disabledHours,
            disabledMinutes,
        };
    };

    const handleDatePickerChange = (date: any) => {
        if (onChange) {
            onChange(date ? moment(date.toString()) : undefined);
        }
    };

    const disabledDateTime = (): any => {
        if (minimumDate) {
            return disabledDateTimeBefore();
        }
        if (maximumDate) {
            return disabledDateTimeAfter();
        }
        return {};
    };

    return <TimePicker
        minuteStep={minuteStep}
        format={format}
        placeholder={placeholder}
        allowClear={false}
        suffixIcon={null}
        variant="outlined"
        needConfirm={needConfirm}
        className={classNames(`ranger-picker-single focus:border-b active:border-b hover:border-b border-blue-600 ${className}`)}
        value={value ? dayjs(value.format("YYYY-MM-DD HH:mm:ss")) : undefined}
        onChange={(date) => {
            handleDatePickerChange(date)
        }}
        disabledTime={disabledDateTime}
        disabled={disabled}

    />
}