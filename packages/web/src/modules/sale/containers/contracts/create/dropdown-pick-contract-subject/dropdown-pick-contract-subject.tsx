import { Dropdown } from "antd";
import { AddressModel, CONTRACT_OBJECT_TYPE, CONTRACT_SUBJECT_TYPE, CompanyModel, ContactJobModel, ContactModel, CustomerModel, TYPE_CONTACT_SELECT } from "core-model";
import { ContactDetailProvider, useCreateContractssContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { forwardRef, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, RadioGroup } from "web-components";
import { BankAccountModel, OBJECT_TYPE_BANK_ACCOUNT } from "../../../../../../../../core/src/models/bank-account-model";
import { DetailContactModal } from "../../../modal-detail-contact/modal-detail-contact";
import { EnterpriseDetail } from "./enterprise-detail";
import { TabSelectContractSubject } from "./tab-select-contract-subject";
interface IProps {
    showDropdown?: boolean
    onSelect?: (item: (CustomerModel | ContactModel), type: CONTRACT_SUBJECT_TYPE) => void
}
export const DropdownPickContractSubject = observer(forwardRef(({ showDropdown }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation('contracts')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const [isActive, setActive] = useState(false)
    const [tabType, setTabType] = useState<TYPE_CONTACT_SELECT[]>()
    const { data, getDetailCompany, getListBankAccount } = useCreateContractssContext();
    const divRef = useRef<HTMLDivElement>(null)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onClearPrivious = () => {
        data.default_enterprise = undefined
        data.default_bankAccount = undefined
        data.enterPriseDefaultBankAccount = undefined
        data.buyer_subject_type = undefined
        setShowDropdown(false)
        setActiveDropdonw(false);
    }

    const fetchJobDefault = async () => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            let resApi = await ContactAPI.listJob(data.contact?.id)
            if (resApi.Status) {
                data.contact!.jobs = resApi.Data.data
                let defaultJob = data.contact?.jobs?.find((item) => item.is_default == 1)
                if (defaultJob) {
                    getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                        if (res.status) {
                            data.enterPriseDefaultBankAccount = res.data.find((item) => item.is_default == 1)
                        }
                    })
                    getDetailCompany(defaultJob.company_id).then(res => {
                        if (res.status) {
                            data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                        }
                    })
                }
            }
            getListBankAccount(data.contact?.id, OBJECT_TYPE_BANK_ACCOUNT.LEAD).then(res => {
                if (res.status) {
                    data.default_bankAccount = res.data.find((item) => item.is_default == 1)
                }
            })
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            let resApi = await CustomerAPI.listJob(data.customer?.id)
            if (resApi.Status) {
                data.customer!.jobs = resApi.Data.data
                let defaultJob = data.customer?.jobs?.find((item) => item.is_default == 1)
                if (defaultJob) {
                    getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                        if (res.status) {
                            data.enterPriseDefaultBankAccount = res.data.find((item) => item.is_default == 1)
                        }
                    })
                    getDetailCompany(defaultJob.company_id).then(res => {
                        if (res.status) {
                            data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                        }
                    })
                }
            }
            getListBankAccount(data.customer?.id, OBJECT_TYPE_BANK_ACCOUNT.CUSTOMER).then(res => {
                if (res.status) {
                    data.default_bankAccount = res.data.find((item) => item.is_default == 1)
                }
            })
        }
    }

    const fetchJobInformation = async (company_id: number, type?: any) => {
        getListBankAccount(company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
            if (res.status) {
                let defaultAccount = res.data.find((item) => item.is_default == 1)
                data.default_bankAccount = defaultAccount ? defaultAccount : new BankAccountModel()
            }
        })
        getDetailCompany(company_id).then(res => {
            if (res.status) {
                data.default_enterprise = Object.assign(new CompanyModel(), res.data)
            }
        })
    }

    const onSelectSubject = (item, type) => {
        data.buyer_subject_type = CONTRACT_OBJECT_TYPE.PERSONAL
        if (type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            data.contact = item
            data.contract_subject_type = type
        }
        if (type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            data.customer = item
            data.contract_subject_type = type
        }
        fetchJobDefault()
    }

    const onSelectItem = (item: CustomerModel | ContactModel, type: CONTRACT_SUBJECT_TYPE) => {
        onClearPrivious()
        onSelectSubject(item, type)
    }

    const handleChangeDropdown = () => {
        setActiveDropdonw(true)
        setShowDropdown(true)
    }

    const onChangeJob = async (item: ContactJobModel, type: CONTRACT_SUBJECT_TYPE) => {
        if (type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            data.contact!.jobs = data.contact?.jobs?.map((el) => {
                el.is_default = el.id == item.id ? 1 : 0
                return el
            })
        }
        if (type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            data.customer!.jobs = data.customer?.jobs?.map((el) => {
                el.is_default = el.id == item.id ? 1 : 0
                return el
            })
        }
        await fetchJobInformation(item.company_id!, type)
    }

    const reFresh = (value: ContactJobModel) => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            ContactAPI.listJob(data.contact?.id).then((res) => {
                if (res.Status) {
                    data.contact!.jobs = res.Data.data
                }
            })
            fetchJobInformation(value.company_id!)
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            CustomerAPI.listJob(data.customer?.id).then((res) => {
                if (res.Status) {
                    data.customer!.jobs = res.Data.data
                }
            })
            fetchJobInformation(value.company_id!)
        }
    }


    const returnObjectID = () => {
        let id = ""
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            id = data.customer?.id ? data.customer.id.toString() : ""
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            id = data.contact?.id ? data.contact.id.toString() : ""
        }
        return id
    }

    useEffect(() => {
        if (data.contract_subject_type) {
            setShowDropdown(false)
        } else {
            setShowDropdown(true)
        }
    }, [data.contract_subject_type])


    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">

        {isShowDropDown && <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectContractSubject keyword={keyword}
                    onSelect={onSelectItem} />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                if (!value) {
                    setKeyword(undefined)
                    if (data.contract_subject_type == undefined) {
                        setShowDropdown(true)
                    } else {
                        setShowDropdown(false)
                    }
                }
                setActiveDropdonw(value)
            }}
        >
            {isActiveDropdonw ?
                <div
                    onClick={(e) => {
                        setActiveDropdonw(true)
                        e.stopPropagation()
                    }}
                    className="border-b-[1px] w-[400px] border-blue-500 flex flex-row items-center space-x-2">
                    <IconBase icon="search-outline" size={16} />
                    <input
                        autoFocus
                        placeholder={t('choose')!}
                        ref={inputRef}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value);
                            e.stopPropagation();
                        }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                    />
                </div>
                :
                <button className=" rounded px-[44px] w-[280px] h-[120px] flex flex-row items-center justify-center gap-2 py-[2px] border border-dashed border-gray-200">
                    <IconBase icon="handover-outline" size={"40px"} color={Colors.gray[500]} />
                    <span className="font-medium text-llg">{t("add_customer")}</span>
                </button>
            }
        </Dropdown>}

        {data.customer && data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER &&
            <div className="flex flex-col border border-gray-100 p-3">
                <div className="flex flex-row justify-between  ">
                    <div className="flex flex-col space-y-2.5">
                        <span className="font-medium text-md">{data.customer.fullname}</span>
                        <div className="flex flex-col space-y-1.5">
                            <div className="flex flex-row space-x-2">
                                <IconBase icon="call-outline" size="14px" />
                                {data.customer?.phone_number ?
                                    <span className="text-lmd font-normal">{data.customer.phone_number}</span>
                                    :
                                    <button
                                        onClick={() => {
                                            setTabType([TYPE_CONTACT_SELECT.PHONE])
                                            setActive(true)
                                        }}
                                        className="text-blue-300 underline">
                                        {t("add_phone")}
                                    </button>
                                }
                            </div>
                            <div className="flex flex-row space-x-2">
                                <IconBase icon="location-outline" size="14px" />
                                {data.customer?.default_address ?
                                    <span className="text-lmd font-normal">
                                        {data.customer?.default_address?.address} {" "}
                                        {data.customer?.default_address?.ward} {" "}
                                        {data.customer?.default_address?.district} {" "}
                                        {data.customer?.default_address?.province} {" "}
                                    </span>
                                    :
                                    <button
                                        onClick={() => {
                                            setTabType([TYPE_CONTACT_SELECT.ADDRESS])
                                            setActive(true)
                                        }}
                                        className="text-blue-300 underline">
                                        {t("add_address")}
                                    </button>
                                }

                            </div>
                        </div>
                    </div>
                    <button className="flex flex-col justify-center"
                        onClick={() => {
                            handleChangeDropdown()
                        }}
                    >
                        <span className="text-blue-300 text-14">{t("change")}</span>
                    </button>
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="text-lmd font-normal">{t("buyer_subject")}</span>
                    <RadioGroup
                        primary
                        size="xs"
                        onChange={(value) => data.buyer_subject_type = value}
                        value={data.buyer_subject_type}
                        data={[
                            { value: CONTRACT_OBJECT_TYPE.PERSONAL, label: t("personal") },
                            { value: CONTRACT_OBJECT_TYPE.COMPANY, label: t("enterprise") }
                        ]}
                    />
                </div>
                {data.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY &&
                    <div>
                        {
                            data.default_enterprise?.id ?
                                <EnterpriseDetail
                                    onSelectItem={(value) => onChangeJob(value, CONTRACT_SUBJECT_TYPE.CONTACT)}
                                    defaultAccount={data.default_bankAccount}
                                    defaultJob={data.getTheDefaultJobs}
                                    parent={data.customer || []}
                                    item={data.default_enterprise} />
                                :
                                <>
                                    {
                                        <div className="p-2 bg-gray-50 flex flex-row justify-between">
                                            {t("emty_company")}
                                            <button
                                                onClick={() => {
                                                    setTabType([TYPE_CONTACT_SELECT.COMPANY])
                                                    setActive(true)

                                                }}
                                                className="text-blue-300 underline">
                                                {t("add_company")}
                                            </button>
                                        </div>
                                    }
                                </>
                        }
                    </div>
                }
            </div>
        }

        {data.contact && data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT &&
            <div className="flex flex-col  border border-gray-100 p-3 space-y-3.5">
                <div className="flex flex-row justify-between">
                    <div className="flex flex-col space-y-2.5">
                        <span className="font-medium text-md">{data.contact?.fullname}</span>
                        <div className="flex flex-col space-y-1.5">
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="call-outline" size="14px" />
                                {data.contact?.phone_number ?
                                    <span className="text-lmd font-normal">{data.contact?.phone_number}</span>
                                    :
                                    <button
                                        onClick={() => {
                                            setTabType([TYPE_CONTACT_SELECT.PHONE])
                                            setActive(true)
                                        }}
                                        className="text-blue-300 underline">
                                        {t("add_phone")}
                                    </button>
                                }
                            </div>
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="location-outline" size="14px" />
                                {data.contact?.default_address ?
                                    <span className="text-lmd font-normal">
                                        {data.contact?.default_address?.address} {" "}
                                        {data.contact?.default_address?.ward} {" "}
                                        {data.contact?.default_address?.district} {" "}
                                        {data.contact?.default_address?.province} {" "}
                                    </span>
                                    :
                                    <button
                                        onClick={() => {
                                            setTabType([TYPE_CONTACT_SELECT.ADDRESS])
                                            setActive(true)
                                        }}
                                        className="text-blue-300 underline">
                                        {t("add_address")}
                                    </button>
                                }
                            </div>
                        </div>
                    </div>
                    <button className="flex flex-col justify-center"
                        onClick={() => {
                            handleChangeDropdown()
                        }}
                    >
                        <span className="text-blue-300 text-14">{t("change")}</span>
                    </button>
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="text-lmd font-normal">{t("buyer_subject")}</span>
                    <RadioGroup
                        primary
                        size="xs"
                        onChange={(value) => data.buyer_subject_type = value}
                        value={data.buyer_subject_type}
                        data={[
                            { value: CONTRACT_OBJECT_TYPE.PERSONAL, label: t("personal") },
                            { value: CONTRACT_OBJECT_TYPE.COMPANY, label: t("enterprise") }
                        ]}
                    />
                </div>

                {data.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY &&
                    <div>
                        {
                            data.default_enterprise?.id ?
                                <EnterpriseDetail
                                    onSelectItem={(value) => onChangeJob(value, CONTRACT_SUBJECT_TYPE.CONTACT)}
                                    defaultAccount={data.default_bankAccount}
                                    defaultJob={data.getTheDefaultJobs}
                                    parent={data.contact || []}
                                    item={data.default_enterprise} />
                                :
                                <>
                                    {
                                        <div className="p-2 bg-gray-50 flex flex-row justify-between">
                                            {t("emty_company")}
                                            <button
                                                onClick={() => {
                                                    setTabType([TYPE_CONTACT_SELECT.COMPANY])
                                                    setActive(true)

                                                }}
                                                className="text-blue-300 underline">
                                                {t("add_company")}
                                            </button>
                                        </div>
                                    }
                                </>
                        }
                    </div>
                }
            </div>
        }
        {isActive && data.contract_subject_type &&
            <ContactDetailProvider id={returnObjectID()} type={
                data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT ? "CONTACT" : "CUSTOMER"
            } >
                <DetailContactModal
                    onSelected={(value: AddressModel & ContactJobModel & any, type) => {
                        if (type == TYPE_CONTACT_SELECT.COMPANY) {
                            reFresh(value)
                        }
                        if (type == TYPE_CONTACT_SELECT.ADDRESS) {
                            if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
                                data.contact!.default_address = value
                            }
                            if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
                                data.customer!.default_address = value
                            }
                        }
                        if (type == TYPE_CONTACT_SELECT.PHONE) {
                            if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
                                data.contact!.phone_number = value
                            }
                            if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
                                data.customer!.phone_number = value
                            }
                        }
                        setActive(false)
                    }}
                    setOpenModal={setActive}
                    isOpenModal={isActive}
                    type={tabType}
                />
            </ContactDetailProvider>
        }
    </div>
}))
