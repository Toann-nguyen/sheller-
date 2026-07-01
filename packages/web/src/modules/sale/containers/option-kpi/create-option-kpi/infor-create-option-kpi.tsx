import classNames from "classnames";
import { FrequencyOptionKPIType, FrequencyType, WEEKLY_TYPE, dataFrequencyOptionKPI, dataFrequencyOptionKPIForWeekly, dataFrequencyOptionKPIMonth, dataFrequencyOptionKPIQuarter, dataFrequencyOptionKPIYear, dataStatusOptionKPI, dataTypeOptionKPI } from "core-model";
import { useCreateOptionKPIContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, RadioGroup } from "web-components";
interface IProps {
}
export const InfoCreateOptionKPI = observer(({ }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { data } = useCreateOptionKPIContext();

    const onFrequency = (value: FrequencyType) => {
        data.frequency = value;
        if (value === FrequencyType.WEEKLY) {
            data.frequencyStart = WEEKLY_TYPE.MONDAY;
            data.frequencyEnd = WEEKLY_TYPE.TUESDAY;
        }
        if (value === FrequencyType.MONTHLY) {
            data.frequencyStartType = FrequencyOptionKPIType.FIRST;
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
        }
        if (value === FrequencyType.QUARTERLY) {
            data.frequencyStartType = FrequencyOptionKPIType.FIRST;
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
        }
        if (value === FrequencyType.YEARLY) {
            data.frequencyStartType = FrequencyOptionKPIType.FIRST;
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
        }
    }

    const onSelectDay = (item) => {
        data.frequencyStart = item.value;
        if (item.value === WEEKLY_TYPE.MONDAY) {
            data.frequencyEnd = WEEKLY_TYPE.TUESDAY;
        }
        if (item.value === WEEKLY_TYPE.TUESDAY) {
            data.frequencyEnd = WEEKLY_TYPE.WEDNESDAY;
        }
        if (item.value === WEEKLY_TYPE.WEDNESDAY) {
            data.frequencyEnd = WEEKLY_TYPE.THURSDAY;
        }
        if (item.value === WEEKLY_TYPE.THURSDAY) {
            data.frequencyEnd = WEEKLY_TYPE.FRIDAY;
        }
        if (item.value === WEEKLY_TYPE.FRIDAY) {
            data.frequencyEnd = WEEKLY_TYPE.SATURDAY;
        }
        if (item.value === WEEKLY_TYPE.SATURDAY) {
            data.frequencyEnd = WEEKLY_TYPE.SUNDAY;
        }
        if (item.value === WEEKLY_TYPE.SUNDAY) {
            data.frequencyEnd = WEEKLY_TYPE.MONDAY;
        }
    }

    const onSelectMonth = (value: FrequencyOptionKPIType) => {
        data.frequencyStartType = value;
        if (value === FrequencyOptionKPIType.MORE) {
            data.frequencyEndType = FrequencyOptionKPIType.MORE;
            data.start_date = moment();
            data.end_date = moment(data.start_date).add(1, "month");
        } else {
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
            data.start_date = undefined;
            data.end_date = undefined
        }
    }
    const onSelectQuarterly = (value: FrequencyOptionKPIType) => {
        data.frequencyStartType = value;
        if (value === FrequencyOptionKPIType.MORE) {
            data.frequencyEndType = FrequencyOptionKPIType.MORE;
            data.start_date = moment();
            data.end_date = moment(data.start_date).add(3, "month");
        } else {
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
            data.start_date = undefined;
            data.end_date = undefined;
        }
    }

    const onSelectYearly = (value: FrequencyOptionKPIType) => {
        data.frequencyStartType = value;
        if (value === FrequencyOptionKPIType.MORE) {
            data.frequencyEndType = FrequencyOptionKPIType.MORE;
            data.start_date = moment();
            data.end_date = moment(data.start_date).add(1, "year");
        } else {
            data.frequencyEndType = FrequencyOptionKPIType.LAST;
            data.start_date = undefined;
            data.end_date = undefined;
        }
    }

    return <div className="flex flex-col space-y-1 text-gray-900">
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] flex-none text-right">{t('name_kpi')}:</span>
            <input className={classNames("focus:outline-none w-[600px] border-b hover:outline-none text-left",
                {
                    "border-red-400": data.isCheckValidate && !data.name
                })}
                placeholder={t("enter_name")!}
                onChange={(e) => { data.name = e.target.value }}
                value={data.name || ""}
            />
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('status')}:</span>
            <RadioGroup data={dataStatusOptionKPI.map(item => ({ label: t(item.label), value: item.value }))}
                onChange={(value) => { data.status = value }}
                value={data.status}
                primary
            />
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('type_kpi')}:</span>
            <RadioGroup data={dataTypeOptionKPI.map(item => ({ label: t(item.label), value: item.value }))}
                onChange={(value) => { data.type = value }}
                value={data.type}
                primary
            />
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('frequency')}:</span>
            <RadioGroup data={dataFrequencyOptionKPI.map(item => ({ label: t(item.label), value: item.value }))}
                onChange={(value) => { onFrequency(value) }}
                value={data.frequency}
                primary
            />
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('start')}:</span>
            {data.frequency === FrequencyType.WEEKLY &&
                <div className="flex flex-row items-center">
                    {dataFrequencyOptionKPIForWeekly.map((item, index) =>
                        <div key={index}
                            onClick={() => {
                                onSelectDay(item)
                            }}
                            className={classNames("cursor-pointer w-[70px] h-6 flex flex-row justify-center items-center border",
                                { "border-blue-400": data.frequencyStart === item.value },
                            )}>
                            <span>{t(item.label)}</span>
                        </div>
                    )}
                </div>
            }
            {data.frequency === FrequencyType.MONTHLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIMonth.filter(x => x.value !== FrequencyOptionKPIType.LAST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => {
                            onSelectMonth(value)
                        }}
                        value={data.frequencyStartType}
                        primary
                    />
                    <div>
                        {data.frequencyStartType === FrequencyOptionKPIType.MORE &&
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                placeholder={t("choose_date")!}
                                value={data.start_date}
                                onChange={(value) => {
                                    data.start_date = value;
                                    data.end_date = moment(value).add(1, "month");
                                }}
                            />
                        }
                    </div>
                </div>
            }

            {data.frequency === FrequencyType.QUARTERLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIQuarter.filter(x => x.value !== FrequencyOptionKPIType.LAST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => {
                            onSelectQuarterly(value)
                        }}
                        value={data.frequencyStartType}
                        primary
                    />
                    <div>
                        {data.frequencyStartType === FrequencyOptionKPIType.MORE &&
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                placeholder={t("choose_date")!}
                                value={data.start_date}
                                onChange={(value) => {
                                    data.start_date = value;
                                    data.end_date = moment(value).add(1, "quarter");
                                }}

                            />
                        }
                    </div>
                </div>
            }
            {data.frequency === FrequencyType.YEARLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIYear.filter(x => x.value !== FrequencyOptionKPIType.LAST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => {
                            onSelectYearly(value)
                        }}
                        value={data.frequencyStartType}
                        primary
                    />
                    <div>
                        {data.frequencyStartType === FrequencyOptionKPIType.MORE &&
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                placeholder={t("choose_date")!}
                                value={data.start_date}
                                onChange={(value) => {
                                    data.start_date = value;
                                    data.end_date = moment(value).add(1, "year");
                                }}
                            />
                        }
                    </div>
                </div>
            }
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('end')}:</span>
            {data.frequency === FrequencyType.WEEKLY && <div className="flex flex-row items-center">
                {dataFrequencyOptionKPIForWeekly.map((item, index) =>
                    <button key={index}
                        disabled
                        onClick={() => {
                            data.frequencyEnd = item.value
                        }}
                        className={classNames("cursor-pointer w-[70px] h-6 flex flex-row justify-center items-center border",
                            { "border-blue-400": data.frequencyEnd === item.value },
                        )}>
                        <span>{t(item.label)}</span>
                    </button>
                )}
            </div>
            }
            {data.frequency === FrequencyType.MONTHLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIMonth.filter(x => x.value !== FrequencyOptionKPIType.FIRST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => { data.frequencyEndType = value }}
                        value={data.frequencyEndType}
                        primary
                        disabled
                    />
                    <div>
                        {data.frequencyEndType === FrequencyOptionKPIType.MORE &&
                            <span className="px-3">{data.end_date?.format('DD/MM/YYYY')}</span>
                        }
                    </div>
                </div>
            }
            {data.frequency === FrequencyType.QUARTERLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIQuarter.filter(x => x.value !== FrequencyOptionKPIType.FIRST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => { data.frequencyEndType = value }}
                        value={data.frequencyEndType}
                        primary
                        disabled
                    />
                    <div>
                        {data.frequencyEndType === FrequencyOptionKPIType.MORE &&
                            <span className="px-3">{data.end_date?.format('DD/MM/YYYY')}</span>
                        }
                    </div>
                </div>
            }
            {data.frequency === FrequencyType.YEARLY &&
                <div className="flex flex-row items-center">
                    <RadioGroup data={dataFrequencyOptionKPIYear.filter(x => x.value !== FrequencyOptionKPIType.FIRST).map(item => ({ label: t(item.label), value: item.value }))}
                        onChange={(value) => { data.frequencyEndType = value }}
                        value={data.frequencyEndType}
                        primary
                        disabled
                    />
                    <div>
                        {data.frequencyEndType === FrequencyOptionKPIType.MORE &&
                            <span className="px-3">{data.end_date?.format('DD/MM/YYYY')}</span>
                        }
                    </div>
                </div>
            }
        </div>
        <div className="flex flex-col">
            <span className="w-[70px] text-right">{t('description')}:</span>
            <textarea className="focus:outline-none ml-7 min-h-[100px] border p-2 rounded hover:outline-none text-left"
                placeholder={t("enter_description")!}
                onChange={(e) => { data.description = e.target.value }}
                value={data.description || ""}
            />
        </div>
    </div>
});