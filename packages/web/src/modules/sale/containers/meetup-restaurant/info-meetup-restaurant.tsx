import { mdiCar, mdiInvoiceText } from "@mdi/js";
import Icon from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, DatePickerAnt, IconBase, InputEditing } from "web-components";
import { MeetupOptionSelect } from "./meetup-option-select";

export const InfoMeetupRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data } = useCreateMeetupRestaurantContext();
    const [showInfo, setShowInfo] = useState<boolean>(false);
    const dataStyle = [
        {
            label: t("style_us")!,
            key: 1
        },
        {
            label: t("style_vn")!,
            key: 2
        },
        {
            label: t("style_asia")!,
            key: 3
        },
        {
            label: t("style_other")!,
            key: 4
        },
    ]

    const dataConformity = [
        {
            label: t("conformity_for_receive_guests")!,
            key: 1
        },
        {
            label: t("conformity_for_having_lunch")!,
            key: 2
        },
        {
            label: t("conformity_for_having_dinner")!,
            key: 3
        },
        {
            label: t("conformity_for_regular_guests")!,
            key: 4
        },
        {
            label: t("conformity_for_vip_guests")!,
            key: 5
        },
    ]
    const minTime = moment(data!.open_time);

    const disabledHours = () => {
        const hours: any = [];
        for (let i = 0; i < 24; i++) {
            if (i < minTime.hours()) {
                hours.push(i);
            }
        }
        return hours;
    };

    const disabledMinutes = (selectedHour) => {
        if (selectedHour === minTime.hours()) {
            const minutes: number[] = [];
            for (let i = 0; i < 60; i++) {
                if (i < minTime.minutes()) {
                    minutes.push(i);
                }
            }
            return minutes;
        }
        return [];
    };

    const onChangePrice = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.price = Number(currencyFormatToInt(newValue));
    }

    return <div className=" w-1/2 flex flex-col space-y-3 py-4 text-gray-900">
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] text-right">{t("name")}:</span>
            <InputEditing
                placeholder={t('name_placeholder')!}
                onChange={(value) => data!.name = value}
                value={data.name}
            />
        </div>
        {data.error_name && <span className="ml-[70px] text-lxs text-red-400">{t("err_name")}</span>}
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] text-right flex-none">{t("style")}:</span>
            <div className='flex flex-row items-center space-x-2'>
                {data.styles.map((item, index) =>
                    <button key={index} className='flex flex-row items-center bg-blue-50 rounded-2xl'>
                        <span className='pl-2.5 pr-2 text-blue-600'>{dataStyle.find(x => x.key == item)?.label}</span>
                        <button onClick={() => data.styles = data.styles.filter(x => x !== item)}
                            className='p-1'
                        >
                            <IconBase icon='close-outline' size={"16px"} color={Colors.gray[500]} />
                        </button>
                    </button>
                )}
                <MeetupOptionSelect data={dataStyle.filter(x => !data.styles.find(y => String(y) === String(x.key)))}
                    onSelect={(item) => data.styles = [...data.styles, item]}
                />
            </div>

        </div>
        {data.err_style && <span className="ml-[70px] text-lxs text-red-400">{t("err_style")}</span>}
        <div className="flex flex-row items-center justify-between">
            <div>
                <div className="flex flex-row space-x-2 items-center ">
                    <span className="w-[75px] text-right flex-none">{t("price")}:</span>
                    <input
                        className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-[100px] border-b  hover:none text-right`}
                        onChange={(e) => onChangePrice(e.target.value)}
                        value={data?.price && !isNaN(data?.price) && String(data?.price) !== "0" ?
                            currencyFormat(data?.price) : ""}
                    />
                    <span>{CURRENCY_MONEY.VND}/{t("person")}</span>
                </div>
                {data.err_price && <span className="ml-[70px] text-lxs text-red-400">{t("err_price")}</span>}
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className=''>{t("open_time")}:</span>
                <span className=''>{t("from")}:</span>
                <DatePickerAnt
                    picker={"time"}
                    format={"HH:mm"}
                    onChange={(value: any) => {
                        data!.open_time = moment(value);
                    }}
                    minuteStep={15}
                    value={moment(data!.open_time)}
                    placeholder={t('time')!}
                    className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-[3px] rounded-none w-[45px] py-0 bg-transparent'
                />
                <span className=''>{t("to")}:</span>
                <DatePickerAnt
                    picker={"time"}
                    format={"HH:mm"}
                    minuteStep={15}
                    onChange={(value: any) => {
                        data!.end_time = moment(value);
                        console.log("data.end_time:", data.end_time);
                    }}
                    disabledHours={disabledHours}
                    disabledMinutes={disabledMinutes}
                    value={moment(data!.end_time)}
                    className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-[3px] rounded-none w-[45px] py-0 bg-transparent'
                />
            </div>
        </div>
        <div className='flex flex-row items-center space-x-2'>
            <span className="w-[75px] text-right flex-none">{t("conformity")}:</span>
            <div className='flex flex-row items-center space-x-2'>
                {data.conformity.map((item, index) =>
                    <button key={index} className='flex flex-row items-center bg-blue-50 rounded-2xl'>
                        <span className='pl-2.5 pr-2 text-blue-600'>{dataConformity.find(x => x.key == item)?.label}</span>
                        <button onClick={() => data.conformity = data.conformity.filter(x => x !== item)}
                            className='p-1'
                        >
                            <IconBase icon='close-outline' size={"16px"} color={Colors.gray[500]} />
                        </button>
                    </button>
                )}
                <MeetupOptionSelect data={dataConformity.filter(x => !data.conformity.find(y => String(y) === String(x.key)))}
                    onSelect={(item) => data.conformity = [...data.conformity, item]}
                />
            </div>
        </div>
        {data.err_conformity && <span className="ml-[70px] text-lxs text-red-400">{t("err_confomity")}</span>}

        <div className="w-[75px] flex-none text-right">{t("note")}:</div>
        <div className=" ml-7">
            <textarea
                className='resize-none w-full border h-[164px] focus:outline-none border-gray-100 px-3 py-2.5'
                placeholder={t('note_placeholder')!}
                onChange={(value) => data.description = value.target.value}
                value={data.description}
            />
        </div>

        {showInfo &&
            <>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] text-right flex-none">{t("option")}:</span>
                    <div className="flex flex-row items-center">
                        <CheckBox size="xs" primary
                            onChange={(e) => data.isParking = !data.isParking}
                            checked={data.isParking}
                        />
                        <Icon path={mdiCar} size={"16px"} color={Colors.gray[500]} />
                        <span>{t("slot_parking")!}</span>
                    </div>
                    <div className="flex flex-row items-center">
                        <CheckBox size="xs" primary
                            onChange={(e) => data.exportVAT = !data.exportVAT}
                            checked={data.exportVAT}
                        />
                        <Icon path={mdiInvoiceText} size={"16px"} color={Colors.gray[500]} />
                        <span>{t("export_vat")!}</span>
                    </div>
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("phone")}:</span>
                    <InputEditing
                        placeholder={t('enter_phone')!}
                        onChange={(value) => data.phone = value}
                        value={data.phone}
                    />
                </div>

                {data.err_phone && <span className="ml-[70px] text-lxs text-red-400">{t("err_phone")}</span>}
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("website")}:</span>
                    <InputEditing
                        placeholder={t('enter_website')!}
                        onChange={(value) => data.website = value}
                        value={data.website}
                    />
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("note")}:</span>
                    <InputEditing
                        placeholder={t('note_placeholder')!}
                        onChange={(value) => data.note = value}
                        value={data.note}
                    />
                </div>
            </>
        }
        <button onClick={() => setShowInfo(!showInfo)} className="w-full flex justify-center">
            <span className='text-blue-400'>{!showInfo ? t("show_info") : t("hide_info")}</span>
        </button>
    </div>

})