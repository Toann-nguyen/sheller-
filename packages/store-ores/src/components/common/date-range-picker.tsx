import { DatePicker } from "antd";
import dayjs, { Dayjs } from 'dayjs';
import moment from "moment";
import { useEffect, useState } from "react";
const { RangePicker } = DatePicker
interface IProps {
    start?: moment.Moment
    end?: moment.Moment
    onChangeStart?: (value?: moment.Moment) => void
    onChangeEnd?: (value?: moment.Moment) => void
    disableDate?: 'before' | 'after'
    format: string
    showIcon?: boolean;
    onOpenChange?: (value) => void;
}
type RangeValue = [Dayjs | null, Dayjs | null] | null;


export const DateRangePickerAnt = ({ start, end, onOpenChange, onChangeStart, onChangeEnd, disableDate, format, showIcon }: IProps) => {
    const [dates, setDates] = useState<RangeValue>(null);
    const disabled = (d: any) => {
        if (!disableDate) return
        else if (disableDate == 'before') return (!d || d.isBefore(moment()))
        else return (!d || d.isAfter(moment()))
    }

    useEffect(() => {
        let value: RangeValue = [dayjs(start?.format('YYYY-MM-DD')), dayjs(end?.format('YYYY-MM-DD'))]
        setDates(value)
    }, [start, end])

    return <RangePicker
        format={format}
        bordered={false}
        clearIcon={false}
        suffixIcon={showIcon ? undefined : null}
        className={'ranger-picker'}
        dropdownClassName='ranger-picker-dropdown'
        placeholder={["Từ ngày", "Đến ngày"]}
        onOpenChange={onOpenChange}
        onChange={(dates) => {
            console.log('dates', dates)
            if (dates == null) {
                onChangeStart && onChangeStart(undefined)
                onChangeEnd && onChangeEnd(undefined)
            }
            else {
                const start = dates?.[0];
                const end = dates?.[1];

                console.log("start", start?.toDate())
                console.log("end", end?.toDate())
                if (start && end) {
                    onChangeStart && onChangeStart(moment(start?.toDate()))
                    onChangeEnd && onChangeEnd(moment(end.toDate()))
                }
            }
        }}
        disabledDate={d => disabled(d)}
        value={dates}
    />
}