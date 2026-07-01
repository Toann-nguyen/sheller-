// src/MonthWeekPicker.js
import { Dropdown } from 'antd';
import classNames from 'classnames';
import moment from 'moment';
import { useEffect, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
interface IProps {
    className?: string;
    value?: moment.Moment;
    onChange?: (value: moment.Moment) => void;
}
export const WeekPicker = ({ className, value, onChange }: IProps) => {
    const [t] = useTranslation("common");
    const [date, setDate] = useState<moment.Moment>(moment().set('date', 15));
    const [isOpen, setOpen] = useState(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [selectedWeek, setSelectedWeek] = useState<moment.Moment>(moment());

    useEffect(() => {
        if (value) {
            setDate(moment(value));
            setSelectedWeek(moment(value));
        }
    }, [value])

    const onSelectWeek = (week: number) => {
        setSelectedWeek(moment(date).isoWeek(week));
        if (onChange) {
            onChange(moment(date).isoWeek(week));
        }
    };

    const renderWeeks = (month, year) => {
        const startOfMonth = moment().year(year).month(month).startOf('month');
        const endOfMonth = moment().year(year).month(month).endOf('month');
        const weeks = new Set();

        let current = startOfMonth.clone();
        while (current.isBefore(endOfMonth) || current.isSame(endOfMonth, 'day')) {
            weeks.add(current.isoWeek());
            current.add(1, 'week');
        }
        return Array.from(weeks) as number[];
    };

    const renderDropdown = () => {
        return <div className='flex flex-col bg-white p-3 shadow-lg border rounded'>
            <div className='flex flex-row justify-between items-center mb-2'>
                <button className='w-20 justify-start flex'
                    onClick={() => {
                        let newDate = date.add(-1, 'month').set('date', 15);
                        setDate(newDate)
                        forceUpdate();
                    }}
                >
                    <IconBase icon='arrowleft' />
                </button>
                <div className='w-40 text-center text-llg font-medium'>
                    <span>{date.format('MM/YYYY')}</span>
                </div>
                <button className='w-20 justify-end flex'
                    onClick={() => {
                        let newDate = date.add(1, 'month').set('date', 15);
                        setDate(newDate)
                        forceUpdate();
                    }}
                >
                    <IconBase icon='arrowright' />
                </button>
            </div>
            <div className='font-medium text-llg mt-5'>
                <span>{t("weekly")}</span>
            </div>
            {date !== null && (
                <div className='gap-x-3 flex flex-row mt-2'>
                    {renderWeeks(moment(date).month(), moment(date).year()).map((item, index) => (
                        <button key={index}
                            onClick={() => onSelectWeek(item)}
                            className={classNames('w-[76px] h-7 rounded-full',
                                {
                                    'bg-blue-600 text-white ': selectedWeek?.isoWeek() == item,
                                    'text-gray-700 hover:bg-gray-50': selectedWeek?.isoWeek() != item,
                                }
                            )}
                        >
                            <span>{t("week")} {String(item)}</span>
                        </button>
                    ))}
                </div>
            )}
        </div >
    }

    return (
        <Dropdown trigger={["click"]}
            open={isOpen}
            dropdownRender={renderDropdown}
            onOpenChange={(open) => setOpen(open)}
        >
            <button className={classNames(className + "  flex flex-row items-center space-x-2", {
                "border-blue-600": isOpen
            })}>
                <span>{t("week")} {selectedWeek?.isoWeek()} {selectedWeek?.year()}</span>
                <IconBase icon='arrowdown' size={16} color={"currentColor"} />
            </button>
        </Dropdown>
    );
};
