import { DatePicker } from "antd";
import classNames from "classnames";
import dayjs from 'dayjs';
import moment from "moment";

interface IProps {
    value?: moment.Moment
    onChange?: (value?: moment.Moment) => void
    disableDate?: 'before' | 'after'
    format: string
    showIcon?: boolean
    placeholder?: string
    disableTime?: 'before' | 'after'
    showTime?: string;
    className?: string;
    minimumDate?: moment.Moment;
    clearIcon?: boolean;
    disabled?: boolean
}
export const DatePickerAnt = ({ clearIcon, minimumDate, value, onChange, showTime, disableTime, disableDate, format, showIcon, placeholder, className, disabled }: IProps) => {
    const disabledDate = (d: any) => {
        if (minimumDate) {
            return d && d < dayjs(minimumDate.format("YYYY-MM-DDTHH:mm:ss"));
        }
        if (!disableDate) return;
        else if (disableDate == 'before') return (!d || d.isBefore(moment()))
        else return (!d || d.isAfter(moment()))
    }

    const range = (start: any, end: any) => {
        const result: any[] = [];
        for (let i = start; i < end; i++) {
            result.push(i);
        }
        return result;
    };

    const disabledDateTimeBefore = () => ({
        disabledHours: () => range(0, moment().hour()),
        disabledMinutes: () => range(0, moment().minute()),
    });

    const disabledDateTimeAfter = () => ({
        disabledHours: () => range(moment().hour() + 1, 24),
        disabledMinutes: () => range(moment().minute() + 1, 60),
    });

    return <DatePicker
        format={format}
        bordered={false}
        suffixIcon={showIcon ? undefined : null}
        showTime={showTime ? { format: showTime } : undefined}
        placeholder={placeholder}
        clearIcon={clearIcon}
        className={classNames(`ranger-picker-single ${className}`)}
        dropdownClassName='ranger-picker-single-dropdown'
        value={value ? dayjs(value.format("YYYY-MM-DD HH:mm:ss")) : undefined}
        onChange={(date) => {
            if (date == null) onChange && onChange(undefined)
            else onChange && onChange(moment(new Date(date.toString())))
        }}
        disabledDate={d => disabledDate(d)}
        disabledTime={disableTime ? (disableTime == 'before' ? disabledDateTimeBefore : disabledDateTimeAfter) : undefined}
        disabled={disabled}
    />
}