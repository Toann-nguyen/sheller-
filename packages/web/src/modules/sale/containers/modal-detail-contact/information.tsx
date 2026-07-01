import { mdiAccount, mdiCardAccountDetailsOutline, mdiEarth, mdiGenderMaleFemale, mdiOfficeBuilding } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown } from "antd";
import { getColorFromId } from "core-common";
import { ContactJobModel, ContactModel, GENDER_TYPE } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";

import { useEffect, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectTimeZoneV2 } from "src/based/containers/select-timezone-v2";
import { Colors } from "web-assets";
import { DatePickerAnt, IconBase } from "web-components";
interface IProps {
    contact?: ContactModel;

}
export const InfoContact = observer(({ contact }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let [jobDefault, setJobDefault] = useState<ContactJobModel>();
    let inputFirstRef = useRef<any>();
    let inputMidNameRef = useRef<any>();
    let inputLastRef = useRef<any>();
    const { type } = useContactDetailContext();

    let getData = async () => {
        let res = await ContactAPI.listJob(contact?.id!);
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


    const updateContact = async () => {
        try {
            let res;
            if (type === "CONTACT") {
                res = await ContactAPI.updateContact(contact!.id!, contact);
            }
            if (type === "CUSTOMER") {
                res = await CustomerAPI.updateCustomer(contact!.id!, contact);
            }
        } catch (error) {
            console.log("ERROR", error)
        }
    }

    // const updateInputSize = () => {
    //     if (inputFirstRef.current && contact?.firstname?.length) {
    //         inputFirstRef.current.size = Math.max(1, contact?.firstname!.length);
    //     } else {
    //         inputFirstRef.current.size = 1
    //     }
    // };

    // useEffect(() => {
    //     updateInputSize();
    // }, [contact?.firstname]);

    // const updateMidInputSize = () => {
    //     if (inputMidNameRef.current && contact?.middlename?.length) {
    //         inputMidNameRef.current.size = Math.max(1, contact?.middlename!.length);
    //     } else {
    //         inputMidNameRef.current.size = 5
    //     }
    // };

    // useEffect(() => {
    //     updateMidInputSize();
    // }, [contact?.middlename]);

    // const updateLastInputSize = () => {
    //     if (inputLastRef.current && contact?.lastname?.length) {
    //         inputLastRef.current.size = Math.max(1, contact?.lastname!.length);
    //     } else {
    //         inputLastRef.current.size = 5
    //     }
    // };

    // useEffect(() => {
    //     updateLastInputSize();
    // }, [contact?.lastname]);



    // useEffect(() => {
    //     if (inputFirstRef.current) {
    //         inputFirstRef.current.style.width = `${Math.max(inputFirstRef.current.value.length, 4)}ch`;
    //     }
    // }, [contact?.firstname]);
    // useEffect(() => {
    //     if (inputMidNameRef.current) {
    //         inputMidNameRef.current.style.width = `${Math.max(inputMidNameRef.current.value.length + 1, 4)}ch`;
    //     }
    // }, [contact?.middlename]);
    // useEffect(() => {
    //     if (inputLastRef.current) {
    //         inputLastRef.current.style.width = `${Math.max(inputLastRef.current.value.length + 1, 5)}ch`;
    //     }
    // }, [contact?.lastname]);



    return <div className="pl-14 w-full">
        <div className="flex flex-row space-x-4 p-3 w-full">
            <div className="w-[84px] h-[84px] flex-none rounded-full flex justify-center items-center"
                style={{ backgroundColor: getColorFromId(contact?.id!) }}
            >
                <span className="text-[48px] font-medium leading-normal text-white">{contact?.fullname?.charAt(0)}</span>
            </div>
            <div className="flex flex-col w-[80%] space-y-1.5 flex-none">
                {/* <div className="flex flex-row space-x-1">
                    <input
                        ref={inputLastRef}
                        value={contact?.lastname}
                        placeholder={t("enter_lastname")!}
                        className="font-medium text-lxl  text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            contact!.lastname = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updateContact}
                    />
                    <input
                        ref={inputMidNameRef}
                        value={contact?.middlename}
                        placeholder={t("enter_middle_name")!}
                        className="px-0 mx-0  font-medium text-lxl text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            contact!.middlename = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updateContact}
                    />
                    <input
                        ref={inputFirstRef}
                        value={contact?.firstname}
                        placeholder={t("enter_firstname")!}
                        className="px-0 mx-0  font-medium text-lxl text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            contact!.firstname = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updateContact}
                    />
                </div> */}
                <div className="w-full">
                    <input
                        value={contact?.fullname}
                        placeholder={t("enter_fullname")!}
                        className="font-medium text-lxl w-[50%] text-gray-700 focus:outline-none border-b border-white focus:border-gray-200"
                        onChange={(e) => {
                            contact!.fullname = e.target.value;
                            forceUpdate()
                        }}
                        onBlur={updateContact}
                    />
                </div>
                {/* } */}
                <div className="flex flex-row w-full ">
                    <div className="flex flex-col w-2/6 space-y-1.5 ">
                        <div className="flex flex-row items-center space-x-1">
                            <div className="flex-none">
                                <IconBase icon="birthday-outline" size={"16px"} color={Colors.gray[700]} />
                            </div>
                            <div className="border-b border-gray-100 h-[22px]">
                                <DatePickerAnt
                                    clearIcon={false}
                                    format={"DD/MM/YYYY"}
                                    value={contact?.dob ? moment(contact?.dob) : undefined}
                                    placeholder={"DD/MM/YYYY"}
                                    className="px-0 mx-0 text-gray-700 "
                                    onChange={(date) => {
                                        contact!.dob = moment(date).format('YYYY/MM/DD')
                                        updateContact();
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
                                        contact!.gender = Number(item.key)
                                        updateContact();
                                        forceUpdate();
                                    }
                                }}
                            >
                                <button>
                                    <span className="text-gray-700">{dataGender.find(x => x.key === contact?.gender)?.label || t("select_gender")}</span>
                                </button>
                            </Dropdown>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiCardAccountDetailsOutline} size={"16px"} color={Colors.gray[700]} />
                            <input
                                value={contact?.cccd}
                                placeholder={t("enter_cccd")!}
                                className="px-0 mx-0 text-gray-700 w-[130px] focus:outline-none border-b border-gray-200"
                                onChange={(e) => {
                                    contact!.cccd = e.target.value;
                                }}
                                onBlur={updateContact}
                            />
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <Icon path={mdiEarth} size={"16px"} color={Colors.gray[700]} />
                            <div>
                                <SelectTimeZoneV2
                                    placeholder={t("select_time_zone")!}
                                    onSelect={(item) => {
                                        contact!.timezone = item.name;
                                        updateContact()
                                        forceUpdate()
                                    }}
                                    value={contact?.timezone}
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
                                    <span className="text-gray-700">{jobDefault?.address}, {jobDefault?.ward}, {jobDefault?.district} {jobDefault?.province}</span>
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