import { Dropdown } from "antd";
import { AddressModel, BENEFICIARY_GROUP_TYPE, BENEFICIARY_TYPE, ContactModel, CustomerModel, IUser } from "core-model";
import { ContactAPI, CustomerAPI, RecieverInformation } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { TabSelectBeneficiarySubject } from "./tab-select-beneficiary-subject";

interface IProps {
    onSelect?: (item: RecieverInformation) => void
    value?: RecieverInformation
}

export const DropdownSelectIndividual = observer(({ value, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'expenditure_bill' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>()
    const divRef = useRef<HTMLDivElement>(null)
    const [data, setData] = useState<RecieverInformation>(new RecieverInformation())

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)


    const mappingContactToReceiver = (item: ContactModel, type) => {
        let newReceiver = new RecieverInformation()
        ContactAPI.listAddress({ lead_id: item.id }).then((res) => {
            if (res.Status) {
                newReceiver.address = new AddressModel()
                if (res.Data.data && res.Data.data.length > 0) {
                    let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
                    newReceiver.address = defaultAddress
                }
            }
        })
        newReceiver.receiver_id = item.id
        newReceiver.receiver_type = type
        newReceiver.subject_group = BENEFICIARY_GROUP_TYPE.INDIVIDUAL
        newReceiver.identification_card = item.cccd ? item.cccd : ""
        newReceiver.receiver_name = item.fullname || ""
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.email = item.email ? item.email : ""
        onSelect && onSelect(newReceiver)
    }
    const mappingCustomerToReceiver = (item: CustomerModel, type) => {
        let newReceiver = new RecieverInformation()
        CustomerAPI.listAddress({ customer_id: item.id }).then((res) => {
            if (res.Status) {
                newReceiver.address = new AddressModel()
                if (res.Data.data && res.Data.data.length > 0) {
                    let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
                    newReceiver.address = defaultAddress
                }
            }
        })
        newReceiver.receiver_id = item.id
        newReceiver.receiver_type = type
        newReceiver.subject_group = BENEFICIARY_GROUP_TYPE.INDIVIDUAL
        newReceiver.identification_card = item.cccd ? item.cccd : ""
        newReceiver.receiver_name = item.fullname ? item.fullname : ""
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.email = item.email ? item.email : ""
        onSelect && onSelect(newReceiver)
    }
    const mappingUserToReceiver = (item: IUser, type) => {
        let newReceiver = new RecieverInformation()
        newReceiver.receiver_id = item.id
        newReceiver.receiver_type = type
        newReceiver.subject_group = BENEFICIARY_GROUP_TYPE.INDIVIDUAL
        newReceiver.receiver_name = item.fullname ? item.fullname : ""
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.email = item.email ? item.email : ""
        onSelect && onSelect(newReceiver)
    }

    const onSelectSubject = async (item, type) => {
        setShowDropdown(false)
        if (type == BENEFICIARY_TYPE.CONTACT) {
            mappingContactToReceiver(item, type)
        }
        if (type == BENEFICIARY_TYPE.CUSTOMER) {
            mappingCustomerToReceiver(item, type)
        }
        if (type == BENEFICIARY_TYPE.USER) {
            mappingUserToReceiver(item, type)
        }
    }

    const onSelectItem = async (item: (CustomerModel & ContactModel & IUser), type: BENEFICIARY_TYPE) => {
        await onSelectSubject(item, type)
        setActiveDropdonw(false);
    }

    useEffect(() => {
        if (value?.receiver_id) {
            setData(value)
            setShowDropdown(false)
        }
    }, [value])

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        {isShowDropDown && <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectBeneficiarySubject keyword={keyword}
                    onSelect={onSelectItem} />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                if (!value) {
                    setKeyword(undefined)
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
                    <IconBase icon="addcontact-outline" size={"40px"} color={Colors.gray[500]} />
                    <span className="font-medium text-llg">{t("select_beneficiary")}</span>
                </button>
            }
        </Dropdown>}

        {data?.receiver_id &&
            <div className="w-[750px] flex flex-row bg-gray-50 py-2.5 px-3">
                <div className="flex-1 flex flex-col space-y-1.5 text-lmd">
                    <span className="font-medium">{data.receiver_name}</span>
                    {
                        data?.address?.id && <div className="flex flex-row text-gray-700 items-center gap-2">
                            <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                            <span>{data.address.address}, {data.address.ward}, {data.address.district}, {data.address.province}</span>
                        </div>
                    }
                    <div className="flex flex-row gap-10">
                        {data?.phoneNumber && <div className="flex flex-row items-center gap-2">
                            <IconBase icon="call-outline" size={16} color={Colors.gray[700]} />
                            <span>{data?.phoneNumber}</span>
                        </div>}
                        {data?.email && <div className="flex flex-row items-center gap-2">
                            <IconBase icon="mail-outline" size={16} color={Colors.gray[700]} />
                            <span>{data?.email}</span>
                        </div>}
                    </div>
                    {
                        data?.identification_card && <div className="flex flex-row text-gray-700 items-center gap-2">
                            <IconBase icon="id-outline" size={16} color={Colors.gray[700]} />
                            <span>{data?.identification_card}</span>
                        </div>
                    }
                </div>
                <div className="flex-none">
                    <button
                        onClick={() => {
                            setActiveDropdonw(true)
                            setShowDropdown(true)
                        }}
                        className="text-lmd font-medium text-blue-400"
                    >{t("change")}</button>
                </div>
            </div>
        }
    </div>
})