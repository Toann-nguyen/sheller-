import { DatePicker } from "antd";
import classNames from "classnames";
import dayjs from 'dayjs';
import moment, { Moment } from "moment";
interface IProps {
    value?: Moment;
    onChange?: (value?: Moment) => void;
    disableDate?: 'before' | 'after';
    format: string;
    showIcon?: boolean;
    placeholder?: string;
    showTime?: string;
    className?: string;
    minimumDate?: Moment;
    maximumDate?: Moment;
    inputClassName?: string;
    clearIcon?: boolean;
    disabled?: boolean;
    picker?: 'date' | 'week' | 'month' | 'quarter' | 'year';
    disabledHours?: () => number[];
    disabledMinutes?: (value: number) => number[];
    needConfirm?: boolean;
}

export const DatePickerAnt = ({
    needConfirm = false,
    picker = 'date',
    clearIcon = false,
    minimumDate,
    maximumDate,
    value,
    onChange,
    showTime,
    disableDate,
    format,
    showIcon = true,
    placeholder,
    inputClassName,
    className,
    disabled = false
}: IProps) => {

    const disabledDate = (currentDate) => {
        if (!currentDate) return false;
        if (minimumDate && currentDate.isBefore(minimumDate, 'day')) return true;
        if (maximumDate && currentDate.isAfter(maximumDate, 'day')) return true;
        if (disableDate === 'before' && currentDate.isBefore(moment(), 'day')) return true;
        if (disableDate === 'after' && currentDate.isAfter(moment(), 'day')) return true;
        return false;
    };

    const handleDatePickerChange = (date) => {
        console.log(date);
        if (!date) {
            onChange && onChange(undefined);
        } else {
            onChange && onChange(moment(new Date(date.toString())))
        }
    };

    return (
        <DatePicker
            picker={picker}
            format={format}
            suffixIcon={false}
            showTime={showTime ? { format: showTime } : undefined}
            placeholder={placeholder}
            allowClear={false}
            className={classNames(`ranger-picker-single rounded-none flex justify-center items-center hover:border-b bg-transparent border-b border-blue-600 ${className}`)}
            value={value ? dayjs(value.format("YYYY-MM-DD HH:mm:ss")) : undefined}
            onChange={handleDatePickerChange}
            disabledDate={disabledDate}
            variant="outlined"
            disabled={disabled}
        />
    );
};
