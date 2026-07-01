import { Dropdown } from 'antd'
import classNames from 'classnames'
import { useCreatePlanningReceiptBillsContext } from 'core-modules'
import { observer } from 'mobx-react'
import moment from 'moment'
import { useTranslation } from 'react-i18next'
import { CheckBox, DatePickerAnt, IconBase } from 'web-components'

interface Iprops {
    item?: any
}

export const DropdownSelectDateTimePeriodic = observer(() => {
    const { data } = useCreatePlanningReceiptBillsContext()
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const dropdownData = [
        {
            label: t("weekly"),
            key: "weekly"
        },
        {
            label: t("monthly"),
            key: "monthly"
        },
        {
            label: t("yearly"),
            key: "yearly"
        }
    ]

    const dataWeekDay = [
        {
            label: t("monday"),
            key: "Monday"
        },
        {
            label: t("tuesday"),
            key: "Tuesday"
        },
        {
            label: t("wednesday"),
            key: "Wednesday"
        },
        {
            label: t("thursday"),
            key: "Thursday"
        },
        {
            label: t("friday"),
            key: "Friday"
        },
        {
            label: t("saturday"),
            key: "Saturday"
        },
        {
            label: t("sunday"),
            key: "Sunday"
        }
    ]

    const choseAtDate = () => {
        return (
            <div className='flex flex-row gap-2'>
                {dataWeekDay.map((item, index) =>
                    <button key={index}
                        className={classNames(
                            'flex items-center justify-center py-1 px-[10px] rounded-full',
                            { 'bg-gray-100 ': data.slect_days.indexOf(item.key) == -1 },
                            { 'bg-blue-50 ': data.slect_days.indexOf(item.key) != -1 }
                        )}
                        onClick={() => {
                            if (data.slect_days.indexOf(item.key) == -1) {
                                data.slect_days.push(item.key)
                            } else {
                                data.slect_days = data.slect_days.filter(el => el != item.key)
                            }
                        }}
                    >
                        <span
                            className={classNames(
                                'text-lmd text-blue-600',
                                { 'text-gray-500': data.slect_days.indexOf(item.key) == -1 },
                                { 'text-blue-600 font-medium': data.slect_days.indexOf(item.key) != -1 }
                            )}
                        >
                            {item.label}
                        </span>
                    </button>
                )}
            </div>
        )
    }

    return (
        <div className='flex flex-col gap-2 text-md'>
            <div className='flex flex-row items-center text-md gap-10'>
                <div className='flex flex-row gap-2 items-center'>
                    <div className='flex flex-row  items-center'>
                        <CheckBox
                            size='xs'
                            primary
                            checked={data.periodic}
                            onChange={(value) => data.periodic = value}
                        />
                        <span>{t("periodic")}:</span>
                    </div>
                    {data.periodic && <Dropdown
                        menu={{
                            items: dropdownData,
                            onClick: (item) => {
                                data.periodicType = item.key as "weekly" | "monthly" | "yearly";
                            }
                        }}
                    >
                        <div className='flex flex-row items-center space-x-1'>
                            <span>{dropdownData.find(el => el.key == data.periodicType)?.label}</span>
                            <IconBase icon='arrowdown' size={16} />
                        </div>
                    </Dropdown>}
                </div>

                {data.periodic && <div>
                    {data.periodicType == "monthly" &&
                        <div className='flex flex-row items-center gap-2'>
                            <span>{t("at_date")}:</span>
                            <input
                                type='number'
                                value={data.month_day}
                                onChange={(e) => { data.month_day = Number(e.target.value) }}
                                className='bg-transparent border-b border-gray-300 w-[100px] outline-none '
                            />
                        </div>
                    }
                    {data.periodicType == "yearly" &&
                        <div className='flex flex-row items-center gap-2'>
                            <span className='flex-none'>{t("at_date")}:</span>
                            <DatePickerAnt
                                format="DD/MM"
                                inputClassName="text-left"
                                value={data.select_data_of_year ? moment(data.select_data_of_year, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(values) => data.select_data_of_year = values}
                                clearIcon={false}
                                className="p-0"
                            />
                        </div>
                    }

                    {data.periodicType == "weekly" && <div className='flex flex-row items-center gap-2'>
                        <span>{t("at_day")}:</span>
                        {choseAtDate()}
                    </div>}
                </div>}
            </div >
            {
                data.periodic && <div className='flex flex-row items-center gap-10'>
                    <div className='flex flex-row gap-2'>
                        <span className=''>{t("start")}</span>
                        <div className=''>
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                minimumDate={moment().startOf('date')}
                                inputClassName="text-left"
                                value={data.start_date ? moment(data.start_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(values) => data.start_date = values}
                                clearIcon={false}
                                className="p-0"
                            />
                        </div>
                    </div>
                    <div className='flex flex-row gap-2'>
                        <span className=''>{t("end")}</span>
                        <div className=''>
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                minimumDate={moment().startOf('date')}
                                inputClassName="text-left"
                                value={data.end_date ? moment(data.end_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                onChange={(values) => data.end_date = values}
                                clearIcon={false}
                                className="p-0"
                            />
                        </div>
                    </div>
                    {/* <div className='flex flex-row items-center'>
                    <CheckBox
                        size='xs'
                        checked={true}
                        primary
                        onChange={(value) => { }}
                    />
                    <span>{t("undefined")}</span>
                </div> */}
                </div>
            }
        </div >
    )
})
