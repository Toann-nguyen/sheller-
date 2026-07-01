import { mdiCar, mdiInvoiceText } from "@mdi/js";
import Icon from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, DatePickerAnt, InputCKediter, InputEditing } from "web-components";
import { CreateAddressRestaurant } from "./create-address-restaurant";

export const InfoMeetupRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data } = useCreateMeetupRestaurantContext();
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
            const minutes: any = [];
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

    const onSelectStyle = (item) => {
        if (data.styles.includes(item.key)) {
            data.styles = data.styles.filter(x => x !== item.key);
        } else {
            data.styles = [...data.styles, item.key];
        }
    }
    const onSelectTarget = (item) => {
        if (data.conformity.includes(item.key)) {
            data.conformity = data.conformity.filter(x => x !== item.key);
        } else {
            data.conformity = [...data.conformity, item.key];
        }
    }


    return <div className=" w-2/3 flex flex-col space-y-3 py-4 text-gray-900">
        <div className="flex flex-row space-x-2 items-center">
            <InputEditing
                className="text-llg font-medium"
                placeholder={t('name_placeholder')!}
                onChange={(value) => data!.name = value}
                value={data.name}
            />
        </div>
        {data.error_name && <span className="text-lxs text-red-400">{t("err_name")}</span>}

        <span className=" font-medium" >{t("info_basic")}</span>
        <CreateAddressRestaurant />
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] flex-none text-right">{t("phone")}:</span>
            <InputEditing
                placeholder={t('phone')!}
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
                // inputRender={renderCustomValueDisplay}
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
                // inputRender={renderCustomValueDisplay}
                />
            </div>
        </div>
        <div className="flex flex-col space-x-2 ">
            <span className="w-[75px] text-right flex-none font-medium whitespace-nowrap">{t("style")}</span>
            <div className='  px-10 pt-2 flex flex-row items-center space-x-2'>
                {dataStyle.map((item, index) =>
                    <button
                        onClick={() => onSelectStyle(item)}
                        key={index} className={classNames(' px-2 py-0.5 flex flex-row items-center  rounded-2xl',
                            {
                                "bg-blue-50": data.styles.includes(item.key),
                                "bg-gray-50": !data.styles.includes(item.key)
                            }
                        )} >
                        <span className={classNames('pl-2.5 pr-2  text-llg',
                            {
                                "text-blue-600": data.styles.includes(item.key),
                                "text-gray-500": !data.styles.includes(item.key)
                            }
                        )}>{item.label}</span>
                    </button>)}
            </div>

        </div>
        {data.err_style && <span className="ml-[70px] text-lxs text-red-400">{t("err_style")}</span>}

        <div className=' pt-2 flex flex-col  space-x-2'>
            <span className="flex-none font-medium">{t("conformity")}</span>
            <div className='  px-10 pt-2 flex flex-row items-center space-x-2'>
                {dataConformity.map((item, index) =>
                    <button
                        onClick={() => onSelectTarget(item)}
                        key={index} className={classNames(' px-2 py-0.5 flex flex-row items-center  rounded-2xl',
                            {
                                "bg-blue-50": data.conformity.includes(item.key),
                                "bg-gray-50": !data.conformity.includes(item.key)
                            }
                        )} >
                        <span className={classNames('pl-2.5 pr-2  text-llg',
                            {
                                "text-blue-600": data.conformity.includes(item.key),
                                "text-gray-500": !data.conformity.includes(item.key)
                            }
                        )}>{item.label}</span>
                    </button>)}
            </div>
        </div>
        {data.err_conformity && <span className="ml-[70px] text-lxs text-red-400">{t("err_confomity")}</span>}
        <div className="flex flex-col space-x-2">
            <span className=" flex-none font-medium">{t("option")}</span>
            <div className=" flex flex-row px-10 space-x-10">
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
        </div>
        <div className="w-[75px] flex-none font-medium">{t("show_info")}</div>
        <div className="w-full h-[200px]">
            <InputCKediter
                onChange={(e) => data.note = e}
                value={data.note}
            />
        </div>
    </div>

})