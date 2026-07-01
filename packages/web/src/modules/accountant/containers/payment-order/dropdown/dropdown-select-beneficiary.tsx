import { Dropdown } from "antd";
import classNames from "classnames";
import { AddressModel, ContactModel, CustomerModel, IUser, PAYMENT_ORDER_RECEIVER_TYPE, VendorDetailModel, VendorModel } from "core-model";
import { ContactAPI, CustomerAPI, RecieverInformation } from "core-server";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { TabSelectBeneficiarySubjectV2 } from "./tab-select-beneficiary-subjectV2";

interface IProps {
    onSelect?: (item: RecieverInformation) => void
    value?: any
    disabled?: boolean
}

export const DropdownSelectBeneficiary = observer(({ value, onSelect, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'expenditure_bill' });
    const { cacheStore } = useCoreStores()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState("");
    let infoCompany = cacheStore.infoCompany
    const inputRef = useRef<any>()
    const divRef = useRef<HTMLDivElement>(null)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const mappingContractToReceiver = (item: ContactModel, type) => {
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
        newReceiver.payment_order_receipt_type = type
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
        newReceiver.payment_order_receipt_type = type
        newReceiver.receiver_name = item.fullname ? item.fullname : ""
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.email = item.email ? item.email : ""
        onSelect && onSelect(newReceiver)

    }
    const mappingUserToReceiver = (item: IUser, type) => {
        let newReceiver = new RecieverInformation()
        newReceiver.receiver_id = item.id
        newReceiver.payment_order_receipt_type = type
        newReceiver.receiver_name = item.fullname ? item.fullname : ""
        newReceiver.address = new AddressModel()
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.address.address = infoCompany.address ? infoCompany.address : ""
        newReceiver.address.province = infoCompany.province ? infoCompany.province : ""
        newReceiver.address.district = infoCompany.district ? infoCompany.district : ""
        newReceiver.address.ward = infoCompany.ward ? infoCompany.ward : ""
        newReceiver.address.ward_gso_id = infoCompany.ward_gso_id ? String(infoCompany.ward_gso_id) : undefined
        newReceiver.address.province_gso_id = infoCompany.province_gso_id ? String(infoCompany.province_gso_id) : undefined
        newReceiver.address.district_gso_id = infoCompany.district_gso_id ? String(infoCompany.district_gso_id) : undefined
        newReceiver.email = item.email ? item.email : ""
        onSelect && onSelect(newReceiver)
    }
    const mappingCompanyToReceiver = (item: VendorDetailModel, type) => {
        let newReceiver = new RecieverInformation()
        newReceiver.receiver_id = item.id
        newReceiver.receiver_name = item.name ? item.name : ""
        newReceiver.payment_order_receipt_type = type
        newReceiver.address = new AddressModel()
        newReceiver.phoneNumber = item.phone_number ? item.phone_number : ""
        newReceiver.address.address = item.address ? item.address : ""
        newReceiver.address.province = item.province ? item.province : ""
        newReceiver.address.district = item.district ? item.district : ""
        newReceiver.address.ward = item.ward ? item.ward : ""
        newReceiver.address.ward_gso_id = item.ward_gso_id ? String(item.ward_gso_id) : undefined
        newReceiver.address.province_gso_id = item.province_gso_id ? String(item.province_gso_id) : undefined
        newReceiver.address.district_gso_id = item.district_gso_id ? String(item.district_gso_id) : undefined
        newReceiver.vendor = item
        onSelect && onSelect(newReceiver)
    }

    const onSelectSubject = async (item, type) => {
        setShowDropdown(false)
        if (type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD) {
            mappingContractToReceiver(item, type)
        }
        if (type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER) {
            mappingCustomerToReceiver(item, type)
        }
        if (type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER) {
            mappingUserToReceiver(item, type)
        }
        if (type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR) {
            mappingCompanyToReceiver(item, type)
        }
    }


    const onSelectItem = async (item: (CustomerModel & ContactModel & IUser & VendorModel), type: PAYMENT_ORDER_RECEIVER_TYPE) => {
        await onSelectSubject(item, type)
        setActiveDropdonw(false);
    }

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword("")
            // setActiveDropdonw(false)
        }, 300)
    }


    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectBeneficiarySubjectV2
                    keyword={keyword}
                    onSelect={onSelectItem}
                    setActiveDropdonw={setActiveDropdonw}
                />
            }
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                if (!value) {
                    setKeyword("")
                }
                setActiveDropdonw(value)
            }}
        >
            <div className={classNames("flex flex-row items-center",
                { "border-b-[1px] border-gray-100": !isActiveDropdonw && !disabled },
                { "border-b-[1px] border-blue-600": isActiveDropdonw && !disabled },
            )}>
                {!isActiveDropdonw && value ?
                    <input
                        readOnly
                        value={value.receiver_name}
                        placeholder={t('enter_receiver') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                       focus:ring-transparent text-black text-md
                       h-6 w-full hover:none`}
                    />
                    :
                    <div className="w-full "
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveDropdonw(true);
                            inputRef.current.focus()
                        }}
                    >
                        <input
                            placeholder={t('enter_receiver') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                        // onFocus={() => {
                        //     setActiveDropdonw(true);
                        // }}
                        />
                    </div>}
            </div>
        </Dropdown>
    </div>
})

