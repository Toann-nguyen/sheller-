import { Dropdown } from "antd";
import classNames from "classnames";
import { AddressModel, CompanyModel, ContactModel, CustomerModel, IUser, PAYER_SUBJECT_TYPE } from "core-model";
import { ContactAPI, CustomerAPI, PayeerInformation } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { TabSelectPayerSubject } from "./tab-select-payer-subject";

interface IProps {
    onSelect?: (item: PayeerInformation) => void
    value?: any
}

export const DropdownSelectPayer = observer(({ value, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation('pos', { keyPrefix: 'modal_order' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isShowDropDown, setShowDropdown] = useState(true);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>()
    const divRef = useRef<HTMLDivElement>(null)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const mappingContractToReceiver = (item: ContactModel, type) => {
        let newPayer = new PayeerInformation()
        ContactAPI.listAddress(item.id).then((res) => {
            if (res.Status) {
                newPayer.address = new AddressModel()
                if (res.Data.data && res.Data.data.length > 0) {
                    let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
                    newPayer.address = defaultAddress
                }
            }
        })
        newPayer.payer_id = item.id
        newPayer.payer_phone_number = item.phone_number ? item.phone_number : ""
        newPayer.name = item.fullname || ""
        onSelect && onSelect(newPayer)
    }
    const mappingCustomerToReceiver = (item: CustomerModel, type) => {
        let newPayer = new PayeerInformation()
        CustomerAPI.listAddress(item.id).then((res) => {
            if (res.Status) {
                newPayer.address = new AddressModel()
                if (res.Data.data && res.Data.data.length > 0) {
                    let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
                    newPayer.address = defaultAddress
                }
            }
        })
        newPayer.payer_id = item.id
        newPayer.payer_phone_number = item.phone_number ? item.phone_number : ""
        newPayer.name = item.name ? item.name : ""
        onSelect && onSelect(newPayer)

    }

    const onSelectSubject = async (item, type) => {
        setShowDropdown(false)
        if (type == PAYER_SUBJECT_TYPE.CONTACT) {
            mappingContractToReceiver(item, type)
        }
        if (type == PAYER_SUBJECT_TYPE.CUSTOMER) {
            mappingCustomerToReceiver(item, type)
        }
    }


    const onSelectItem = async (item: (CustomerModel & ContactModel & IUser & CompanyModel), type: PAYER_SUBJECT_TYPE) => {
        await onSelectSubject(item, type)
        setActiveDropdonw(false);
    }

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword("")
            setActiveDropdonw(false)
        }, 300)
    }


    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col w-full">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={() =>
                <TabSelectPayerSubject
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
                { "border-b-[1px] border-gray-100": !isActiveDropdonw },
                { "border-b-[1px] border-blue-600": isActiveDropdonw },
            )}>
                {!isActiveDropdonw && value ?
                    <input
                        readOnly
                        value={value.name}
                        placeholder={t('enter_buyer_name') || ""}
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
                            placeholder={t('enter_buyer_name') || ""}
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

