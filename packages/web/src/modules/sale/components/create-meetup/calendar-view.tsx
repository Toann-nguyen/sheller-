import { mdiRepeat } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Calendar } from "antd";
import classNames from "classnames";
import { useCreateMeetupContext } from "core-modules";
import dayjs from 'dayjs';
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import "./calendar-view.css";

export const CalendarView = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { plans } = useCreateMeetupContext();
    const headerRender = ({ value, type, onChange, onTypeChange }) => {
        const handlePrev = () => {
            onChange(value.clone().subtract(1, type));
        };

        const handleNext = () => {
            onChange(value.clone().add(1, type));
        };

        const handleToday = () => {
            onChange(dayjs(moment().format("YYYY-MM-DDTHH:mm:ss")));
        }

        return (
            <div className="h-10 flex flex-row justify-between items-center">
                <div>
                    {moment(value.toISOString()).format("MMYYYY") !== moment().format("MMYYYY") &&
                        <button
                            className="text-lmd text-gray-700 border border-gray-200 rounded py-1.5 px-3"
                            onClick={handleToday}>{t("today")}</button>
                    }
                </div>
                <div>
                    <button onClick={handlePrev}>
                        <IconBase icon="arrowleft" size={20} color={Colors.gray[500]} />
                    </button>
                    <span>{value.format('MMMM YYYY')}</span>
                    <button onClick={handleNext}>
                        <IconBase icon="arrowright" size={20} color={Colors.gray[500]} />
                    </button>
                </div>
            </div>
        );
    };

    const cellRender = (value) => {
        return <div className="absolute -top-2 -left-4">
            <Icon path={mdiRepeat} size={"10px"} />
        </div>
    }

    const fullCellRender = (value) => {
        // Custom logic for rendering full cell
        const currentDate = moment().format('YYYY-MM-DD');
        let res = plans.find((item) => item.date === value.format('YYYY-MM-DD'));
        console.log('res', res)
        const cellStyle = {
            padding: '8px',
            border: '1px solid #ccc',
        };

        return (
            <div style={{ ...cellStyle, position: 'relative' }}
                className={classNames("", { "text-blue-400": res })}
            >
                {value.date()}
                {res &&
                    <div className="w-2 h-2 bg-blue-400 absolute rounded-full top-1 right-1" />
                }
            </div>
        );
    };

    return <div className='w-full h-[268px]'>
        <Calendar
            headerRender={headerRender}
            fullscreen={false}
            className='h-[268px]'
            fullCellRender={fullCellRender}
        />
    </div>
})