import { Dropdown, Spin } from "antd";
import { AddressModel, CompanyModel, CONTACT_JOB_TYPE, ContactJobModel, ContactModel, CustomerModel, PRODUCT_QUOTE_OBJECT_TYPE, TYPE_CONTACT_SELECT } from "core-model";
import { ContactDetailProvider, useCreateProductPriceQuotesContext } from "core-modules";
import { ContactAPI, CustomerAPI, ProductQuoteRecipentModel } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, RadioGroup } from "web-components";
import { BankAccountModel, OBJECT_TYPE_BANK_ACCOUNT } from "../../../../../../../core/src/models/bank-account-model";
import { DetailContactModal } from "../../modal-detail-contact/modal-detail-contact";
import { EnterpriseDetail } from "./enterprise-detail";
import { TabSelectQuoteSubject } from "./tab-select-quote-recipient-subject";

export const DropdownPickSubject = observer(() => {
    const [t, i18n, ready] = useTranslation('product_price_quote', { keyPrefix: 'create' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const { data, getDetailCompany,
        getListBankAccount } = useCreateProductPriceQuotesContext();
    const divRef = useRef<HTMLDivElement>(null)
    const [isActive, setActive] = useState(false)
    const [tabType, setTabType] = useState<TYPE_CONTACT_SELECT[]>()
    const [loading, setLoading] = useState(false)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    useEffect(() => {
        if (data.customer_type) {
            setShowDropdown(false)
        } else {
            setShowDropdown(true)
        }
    }, [data.customer_type])

    const fetchJobInformation = async (company_id) => {
        getListBankAccount(company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
            if (res.status) {
                let defaultAccount = res.data.find((item) => item.is_default == 1)
                data.enterpriseBankAccount = defaultAccount ? defaultAccount : new BankAccountModel()
            }
        })
        getDetailCompany(company_id).then(res => {
            if (res.status) {
                data.default_enterprise = Object.assign(new CompanyModel(), res.data)
            }
        })
    }

    const reFresh = (value: ContactJobModel) => {
        if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
            ContactAPI.listJob(data.quote_recipent?.id).then((res) => {
                if (res.Status) {
                    data.quote_recipent!.jobs = res.Data.data
                }
            })
            fetchJobInformation(value.company_id)
        }
        if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
            CustomerAPI.listJob(data.quote_recipent?.id).then((res) => {
                if (res.Status) {
                    data.quote_recipent!.jobs = res.Data.data
                }
            })
            fetchJobInformation(value.company_id)
        }
    }

    const mappingContact = async (item: ContactModel, type: PRODUCT_QUOTE_OBJECT_TYPE) => {
        let newQuoteRecipient = new ProductQuoteRecipentModel()
        ContactAPI.listJob(item.id).then((res) => {
            if (res.Status) {
                newQuoteRecipient.jobs = res.Data.data
            }
        })
        newQuoteRecipient.id = item.id
        newQuoteRecipient.name = item.fullname
        newQuoteRecipient.phoneNumber = item.phone_number
        newQuoteRecipient.address = item.default_address ? item.default_address?.address + " " + item.default_address?.ward + " " + item.default_address?.district + " " + item.default_address?.province : ""
        newQuoteRecipient.companyName = item.company
        newQuoteRecipient.emails = []
        if (item.email) {
            newQuoteRecipient.emails.push(item.email)
        }
        if (item.email2) {
            newQuoteRecipient.emails.push(item.email2)
        }
        if (item.email3) {
            newQuoteRecipient.emails.push(item.email3)
        }
        if (item.email4) {
            newQuoteRecipient.emails.push(item.email4)
        }
        if (item.email5) {
            newQuoteRecipient.emails.push(item.email5)
        }
        data.quote_recipent = newQuoteRecipient
        data.customer_type = type

        let resApi = await ContactAPI.listJob(data.quote_recipent?.id)
        if (resApi.Status) {
            data.quote_recipent!.jobs = resApi.Data.data
            let defaultJob = data.quote_recipent?.getTheDefaultJobs
            if (defaultJob) {
                getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                    if (res.status) {
                        data.enterpriseBankAccount = res.data.find((item) => item.is_default == 1)
                    }
                })
                getDetailCompany(defaultJob.company_id).then(res => {
                    if (res.status) {
                        data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                    }
                })
            }
        }
    }

    const mappingCustomer = async (item: CustomerModel, type: PRODUCT_QUOTE_OBJECT_TYPE) => {
        let newQuoteRecipient = new ProductQuoteRecipentModel()
        CustomerAPI.listJob(item.id).then((res) => {
            if (res.Status) {
                newQuoteRecipient.jobs = res.Data.data
            }
        })
        newQuoteRecipient.id = item.id
        newQuoteRecipient.name = item.fullname
        newQuoteRecipient.phoneNumber = item.phone_number
        newQuoteRecipient.address = item.default_address ? item.default_address?.address + " " + item.default_address?.ward + " " + item.default_address?.district + " " + item.default_address?.province : ""
        newQuoteRecipient.companyName = item.company_name
        newQuoteRecipient.emails = []
        if (item.email) {
            newQuoteRecipient.emails.push(item.email)
        }
        if (item.email2) {
            newQuoteRecipient.emails.push(item.email2)
        }
        if (item.email3) {
            newQuoteRecipient.emails.push(item.email3)
        }
        data.quote_recipent = newQuoteRecipient
        data.customer_type = type

        let resApi = await CustomerAPI.listJob(data.quote_recipent?.id)
        if (resApi.Status) {
            data.quote_recipent!.jobs = resApi.Data.data
            let defaultJob = data.quote_recipent?.getTheDefaultJobs
            if (defaultJob) {
                getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                    if (res.status) {
                        data.enterpriseBankAccount = res.data.find((item) => item.is_default == 1)
                    }
                })
                getDetailCompany(defaultJob.company_id).then(res => {
                    if (res.status) {
                        data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                    }
                })
            }
        }
    }

    const onSelectSubject = async (item, type) => {
        setShowDropdown(false)
        setLoading(true)
        if (type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
            await mappingContact(item, type)
        }
        if (type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
            await mappingCustomer(item, type)
        }
        setLoading(false)
    }

    const onSelectItem = (item: CustomerModel | ContactModel, type: PRODUCT_QUOTE_OBJECT_TYPE) => {
        onClearPrivious()
        onSelectSubject(item, type)
    }

    const onClearPrivious = () => {
        data.default_enterprise = undefined
        data.enterpriseBankAccount = undefined
        data.customer_type = undefined
        setActiveDropdonw(false);
        setShowDropdown(false)
    }

    const handleChangeDropdown = () => {
        setActiveDropdonw(true)
        setShowDropdown(true)
    }

    const onConfirmSelectItem = async (item) => {
        data.quote_recipent?.jobs?.forEach(el => {
            if (el.id == item.id) {
                el.is_default = 1
            }
        })
        await fetchJobInformation(item.company_id)
    }

    const handleChangeSubjectType = (value) => {
        data.subject_type = value
    }

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        {isShowDropDown && <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectQuoteSubject keyword={keyword}
                    onSelect={onSelectItem} />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                if (!value) {
                    setKeyword(undefined)
                    if (data.customer_type == undefined) {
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

        {data.quote_recipent?.id &&
            <div className="flex flex-col space-y-2 border-gray-100 border p-3">
                <div className="flex flex-row w-full ">
                    <div className="flex w-full flex-col space-y-2.5">
                        <span className="font-medium text-md">{data.quote_recipent.name}</span>
                        <div className="flex flex-col space-y-1.5">
                            <div className="flex flex-row space-x-2">
                                <IconBase icon="call-outline" size="14px" />
                                <span className="text-lmd font-normal">{data.quote_recipent.phoneNumber}</span>
                            </div>
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="location-outline" size="14px" />
                                {data.quote_recipent?.address ? <span className="text-lmd font-normal">{data.quote_recipent.address}</span>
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
                    <button className="flex flex-none flex-col justify-center"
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
                        onChange={(value) => handleChangeSubjectType(value)}
                        value={data.subject_type}
                        data={[
                            { value: CONTACT_JOB_TYPE.PERSONAL, label: t("personal") },
                            { value: CONTACT_JOB_TYPE.COMPANY, label: t("enterprise") }
                        ]}
                    />
                </div>
                {data.subject_type == CONTACT_JOB_TYPE.COMPANY &&
                    <div>
                        {
                            !loading && data.default_enterprise?.id &&
                            <EnterpriseDetail
                                onSelectItem={(value) => onConfirmSelectItem(value)}
                                defaultAccount={data.enterpriseBankAccount}
                                defaultJob={data.quote_recipent.getTheDefaultJobs}
                                parent={data.quote_recipent || []}
                                item={data.default_enterprise} />
                        }
                        {
                            loading &&
                            <div className="p-2 bg-gray-50 flex flex-row items-center justify-center">
                                <Spin />
                            </div>
                        }
                        {!loading && !data.default_enterprise?.id &&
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
                    </div>
                }
            </div>
        }
        {/* <ModalAddCompany
            ref={modalAddRef}
            triggerFetchJobDetail={(job) => fetchJobInformation(job.company_id)}
            contact={data.quote_recipent}
            type={data.customer_type} /> */}
        {/* <AddSouceInProductQuote
            onSelectted={() => {
                setActive(false)
            }}
            tabType={tabType}
            id={data?.quote_recipent?.id}
            type={data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD ? "CONTACT" : "CUSTOMER"}
            isActiveModal={isActive}
        /> */}

        {isActive && data?.quote_recipent?.id &&
            <ContactDetailProvider id={data.quote_recipent?.id ? data.quote_recipent?.id.toString() : ""} type={
                data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD ? "CONTACT" : "CUSTOMER"
            } >
                <DetailContactModal
                    onSelected={(value: AddressModel & ContactJobModel, type) => {
                        if (type == TYPE_CONTACT_SELECT.COMPANY) {
                            reFresh(value)
                        }
                        if (type == TYPE_CONTACT_SELECT.ADDRESS) {
                            data.quote_recipent!.address = value.address + " " + value.ward + " " + value.district + " " + value.province
                        }
                        setActive(false)
                    }}
                    setOpenModal={setActive}
                    isOpenModal={isActive}
                    type={tabType}
                />
            </ContactDetailProvider>}
    </div>
})





