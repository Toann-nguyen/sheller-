import { Dropdown } from 'antd';
import { isSameDay } from 'date-fns';
import { enUS, vi } from 'date-fns/esm/locale';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { DateRangePicker, createStaticRanges } from 'react-date-range';
import "react-date-range/dist/styles.css"; // main css file
import "react-date-range/dist/theme/default.css"; // theme css file
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { useStores } from 'web-store';
import { IconBase } from './icon-base';

interface IProps {
    startDate?: moment.Moment;
    endDate?: moment.Moment;
    onChange?: (start: moment.Moment, end: moment.Moment) => void;
    format?: string;
}
export const DatePickerCustom = ({ format, startDate, endDate, onChange }: IProps) => {
    const { uiStore } = useStores();
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: 'datepicker' })
    let defaultFormat = format || "DD/MM/YYYY";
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
    }, [startDate, endDate])

    const handleOnChange = (ranges) => {
        const { selection } = ranges;
        setState([selection]);
        onChange && onChange(moment(selection.startDate), moment(selection.endDate));
    };


    const staticRanges = [
        // ...defaultStaticRanges,
        ...createStaticRanges([
            {
                label: t('today') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().startOf('day').valueOf()),
                    endDate: new Date(moment().startOf('day').valueOf()),
                }),
            },
            {
                label: t('yesterday') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().add(-1, 'day').startOf('day').valueOf()),
                    endDate: new Date(moment().add(-1, 'day').startOf('day').valueOf()),
                }),
            },

            {
                label: t('thisweek') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().startOf('week').valueOf()),
                    endDate: new Date(moment().endOf('week').valueOf()),
                }),
            },
            {
                label: t('lastweek') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().add(-1, 'week').startOf('week').valueOf()),
                    endDate: new Date(moment().add(-1, 'week').endOf('week').valueOf()),
                }),
            },
            {
                label: t('thismonth') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().startOf('month').valueOf()),
                    endDate: new Date(moment().endOf('month').valueOf()),
                }),
            },
            {
                label: t('lastmonth') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().add(-30, 'day').valueOf()),
                    endDate: new Date(moment().startOf('day').valueOf()),
                }),
            },
            {
                label: t('day35') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().add(-35, 'day').valueOf()),
                    endDate: new Date(moment().startOf('day').valueOf()),
                }),
            },
            {
                label: t('twomonth') || "",
                isSelected(range) {
                    const definedRange = this.range();
                    return (
                        isSameDay(range.startDate!, definedRange.startDate!) &&
                        isSameDay(range.endDate!, definedRange.endDate!)
                    );
                },
                range: () => ({
                    startDate: new Date(moment().add(-60, 'day').valueOf()),
                    endDate: new Date(moment().startOf('day').valueOf()),
                })
            }
        ])
    ];

    return (
        <Dropdown
            trigger={["click"]}
            dropdownRender={() =>
                <div>
                    <DateRangePicker
                        locale={uiStore.language === "vi" ? vi : enUS}
                        onChange={handleOnChange}
                        moveRangeOnFirstSelection={false}
                        months={2}
                        ranges={state}
                        direction="horizontal"
                        staticRanges={staticRanges}
                    />
                </div>
            }>
            <button onClick={(e) => e.preventDefault()}
                className="text-gray-700 flex flex-row items-center"
            >
                <div className='flex flex-col items-start px-1.5 gap-0.5'>
                    {staticRanges.find(x => moment(x.range().startDate).format(defaultFormat) === moment(state[0].startDate).format(defaultFormat)) ?
                        <span className='text-gray-700 text-lmd font-medium'>{staticRanges.find(x => moment(x.range().startDate).format(defaultFormat) === moment(state[0].startDate).format(defaultFormat) && moment(x.range().endDate).format(defaultFormat) === moment(state[0].endDate).format(defaultFormat))?.label}</span>
                        :
                        <span className='text-gray-700 text-lmd font-medium'>{t("other")}</span>
                    }
                    <span className='text-gray-700 text-xs'>{moment(state[0].startDate).format(defaultFormat)} - {moment(state[0].endDate).format(defaultFormat)}</span>
                </div>
                <IconBase icon='arrowdown' size={"16px"} color={Colors.gray[700]} />
            </button>
        </Dropdown>

    );
};


