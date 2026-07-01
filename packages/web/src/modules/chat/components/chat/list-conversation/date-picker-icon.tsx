import { Dropdown, Tooltip } from 'antd';
import { enUS, vi } from 'date-fns/esm/locale';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { DateRange } from 'react-date-range';
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import { useStores } from 'web-store';

interface IProps {
    startDate?: moment.Moment;
    endDate?: moment.Moment;
    onChange?: (start: moment.Moment, end: moment.Moment) => void;
    cancel?: () => void;
}
export const DatePickerIcon = ({ startDate, endDate, onChange, cancel }: IProps) => {
    const [isOpen, setOpen] = useState(false);
    const { uiStore } = useStores();
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: 'datepicker' })
    const [t2,] = useTranslation('common')
    const [t3] = useTranslation("chat");
    const [state, setState] = useState([
        {
            startDate: new Date(moment().startOf('day').valueOf()),
            endDate: new Date(moment().startOf('day').valueOf()),
            key: "selection"
        }
    ]);

    useEffect(() => {
        if (startDate && endDate)
            setState([{
                startDate: new Date(startDate.startOf('day').valueOf()),
                endDate: new Date(endDate.startOf('day').valueOf()),
                key: "selection"
            }])
    }, [startDate, endDate, isOpen])

    const handleOnChange = (ranges) => {
        const { selection } = ranges;
        setState([selection]);

    };

    const onConfirm = () => {
        onChange && onChange(moment(state[0].startDate), moment(state[0].endDate));
        setOpen(false)
    }

    const onCancel = () => {
        cancel && cancel()
        setState([
            {
                startDate: new Date(moment().startOf('day').valueOf()),
                endDate: new Date(moment().startOf('day').valueOf()),
                key: "selection"
            }
        ])
        setOpen(false)
    }

    return (
        <Dropdown
            open={isOpen}
            onOpenChange={(open) => { setOpen(open) }}
            trigger={["click"]}
            dropdownRender={() =>
                <div className='shadow-lg'>
                    <div className='flex flex-row h-10 bg-white items-center justify-between px-3'>
                        <div onClick={onCancel}
                            className='text-red-300 cursor-pointer'>
                            <span>{t2('cancel')}</span>
                        </div>
                        <div
                            onClick={onConfirm}
                            className='text-blue-400 cursor-pointer'>
                            <span>{t2('confirm')}</span>
                        </div>
                    </div>
                    <DateRange
                        dateDisplayFormat='dd/MM/yyyy'
                        locale={uiStore.language === "vi" ? vi : enUS}
                        onChange={handleOnChange}
                        moveRangeOnFirstSelection={false}
                        ranges={state}
                    />
                </div>
            }>
            <Tooltip title={t3("filter_last_message")}>
                <button className='relative h-9 w-9 flex-none bg-gray-50 border-gray-100 border rounded' onClick={(e) => { setOpen(true) }}>
                    <IconBase icon="clock-outline" size={16} />
                    {startDate && endDate &&
                        <div className='w-2 h-2 rounded-full bg-red-300 absolute top-0 right-0' />
                    }
                </button>
            </Tooltip>
        </Dropdown>

    );
};


