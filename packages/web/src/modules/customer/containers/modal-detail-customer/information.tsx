import { mdiAccount, mdiCalendarAccountOutline, mdiCardAccountDetailsOutline, mdiEarth, mdiGenderMaleFemale, mdiOfficeBuilding } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown } from "antd";
import { ContactJobModel, CustomerModel, GENDER_TYPE } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";

import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectTimeZoneV2 } from "src/based/containers/select-timezone-v2";
import { Colors } from "web-assets";
import { DatePickerAnt } from "web-components";
interface IProps {
    customer?: CustomerModel;

}
export const InfoCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let [jobDefault, setJobDefault] = useState<ContactJobModel>();
    let inputFirstRef = useRef<any>();
    let inputMidNameRef = useRef<any>();
    let inputLastRef = useRef<any>();
    let getData = async () => {
        let res = await CustomerAPI.listJob(customer?.id!);
        if (res.Status) {
            if (res.Data.data.length > 0) {
                setJobDefault(res.Data.data.find(x => x.is_default == 1))
            }
        }
    }

    useEffect(() => {
        getData();
    }, [])
    let dataGender = [
        {
            key: GENDER_TYPE.MALE,
            label: t("male")
        },
        {
            key: GENDER_TYPE.FEAMALE,
            label: t("female")
        },
        {
            key: GENDER_TYPE.OTHER,
            label: t("other")
        }
    ];

    const updatecustomer = async () => {
        const res = await CustomerAPI.updateCustomer(customer!.id!, customer);
        if (res.Status) {

        }
    }

    useEffect(() => {
        if (inputFirstRef.current) {
            inputFirstRef.current.style.width = `${Math.max(inputFirstRef.current.value.length, 4)}ch`;
        }
    }, [customer?.firstname]);
    useEffect(() => {
        if (inputMidNameRef.current) {
            inputMidNameRef.current.style.width = `${Math.max(inputMidNameRef.current.value.length + 1, 4)}ch`;
        }
    }, [customer?.middlename]);
    useEffect(() => {
        if (inputLastRef.current) {
            inputLastRef.current.style.width = `${Math.max(inputLastRef.current.value.length + 1, 5)}ch`;
        }
    }, [customer?.lastname]);



    return <div className="pl-14 w-full">
        <div className="flex flex-row space-x-4 p-3 w-full">
            <div className="w-[84px] h-[84px] flex-none rounded-full bg-purple-200 flex justify-center items-center">
                <span className="text-[48px] font-medium leading-normal text-purple-400">{customer?.firstname?.charAt(0)}</span>
            </div>
            <div className="flex flex-col w-[80%] space-y-1.5 flex-none">
                <div className="flex flex-row space-x-1">
                    <input
                        ref={inputLastRef}
                        value={customer?.lastname}
                        placeholder={t("enter_lastname")!}
                        className="font-medium text-lxl  text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            customer!.lastname = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updatecustomer}
                    />
                    <input
                        ref={inputMidNameRef}
                        value={customer?.middlename}
                        placeholder={t("enter_middle_name")!}
                        className="px-0 mx-0  font-medium text-lxl text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            customer!.middlename = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updatecustomer}
                    />
                    <input
                        ref={inputFirstRef}
                        value={customer?.firstname}
                        placeholder={t("enter_firstname")!}
                        className="px-0 mx-0  font-medium text-lxl text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            customer!.firstname = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updatecustomer}
                    />
                </div>
                {/* } */}
                <div className="flex flex-row w-full ">
                    <div className="flex flex-col w-2/6 space-y-1.5 ">
                        <div className="flex flex-row items-center space-x-1">
                            <div className="flex-none">
                                <Icon path={mdiCalendarAccountOutline} size={"16px"} color={Colors.gray[700]} />
                            </div>
                            <div className="">
                                <DatePickerAnt
                                    clearIcon={false}
                                    format={"DD/MM/YYYY"}
                                    value={customer?.dob ? moment(customer?.dob) : undefined}
                                    placeholder={t("enter_dob")!}
                                    className="px-0 mx-0 text-gray-700"
                                    onChange={(date) => {
                                        customer!.dob = moment(date).format('YYYY/MM/DD')
                                        updatecustomer();
                                        forceUpdate()
                                    }}
                                />
                            </div>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiGenderMaleFemale} size={"16px"} color={Colors.gray[700]} />
                            <Dropdown
                                menu={{
                                    items: dataGender,
                                    onClick: (item) => {
                                        customer!.gender = Number(item.key)
                                        updatecustomer();
                                        forceUpdate();
                                    }
                                }}
                            >
                                <button>
                                    <span className="text-gray-700">{dataGender.find(x => x.key === customer?.gender)?.label || t("select_gender")}</span>
                                </button>
                            </Dropdown>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiCardAccountDetailsOutline} size={"16px"} color={Colors.gray[700]} />
                            <input
                                value={customer?.cccd}
                                placeholder={t("enter_cccd")!}
                                className="px-0 mx-0 text-gray-700 w-[130px] focus:outline-none border-b border-gray-200"
                                onChange={(e) => {
                                    customer!.cccd = e.target.value;
                                }}
                                onBlur={updatecustomer}
                            />
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiEarth} size={"16px"} color={Colors.gray[700]} />
                            <div>
                                <SelectTimeZoneV2
                                    placeholder={t("select_time_zone")!}
                                    onSelect={(item) => {
                                        customer!.timezone = item.name;
                                        updatecustomer()
                                        forceUpdate()
                                    }}
                                    value={customer?.timezone}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="w-4/6 ">
                        {jobDefault &&
                            <div>
                                <div className="flex flex-row items-center space-x-1">
                                    <span>{t("business_type")}:</span>
                                    <span className="text-gray-700">{jobDefault.type === 1 ? t("personal") : t("company")}</span>
                                </div>
                                <div className="flex flex-row items-center space-x-1">
                                    <Icon path={mdiOfficeBuilding} size={"16px"} color={Colors.gray[700]} />
                                    <span className="text-gray-700">{jobDefault?.company_name}</span>
                                </div>
                                <div className="flex flex-row items-center space-x-1">
                                    <div className="w-4"></div>
                                    <span className="text-gray-700">{jobDefault?.address} {jobDefault?.ward} {jobDefault?.district} {jobDefault?.province}</span>
                                </div>
                                <div className="flex flex-row items-center space-x-1">
                                    <Icon path={mdiAccount} size={"16px"} color={Colors.gray[700]} />
                                    <span className="text-gray-700">{jobDefault?.position}</span>
                                </div>
                                {jobDefault?.business_description &&
                                    <div className="p-2 bg-gray-50">
                                        <span>{jobDefault?.business_description}</span>
                                    </div>
                                }
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    </div >
})