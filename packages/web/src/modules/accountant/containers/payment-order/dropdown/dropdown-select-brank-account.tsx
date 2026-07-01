import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { BankAccountModel } from "core/src/models/bank-account-model";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: BankAccountModel) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    disabled?: boolean;
    value?: any;
    onBlur?: () => void;
    exclude_ids?: string;
    placeholder: string;
    context?: any;
}

export const DropdownSelectBankAccount = observer(({ onSelect, value, placeholder, disabled, context, data }: IProps) => {
    const [t, i18n, ready] = useTranslation('payment-order')
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();

    return <Dropdown
        dropdownRender={()=>
            <SelectBankUserVendor
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setActiveDropdown(false)
                }}
                data={data}
                value={value}
            />
        }
        disabled={disabled}
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {value ?
            <div className="w-full flex items-center gap-2 justify-between">
                <div className="flex  gap-2">
                    <ImageView
                        src={value.bank_logo}
                        className="w-[70px] h-[36px] flex-none object-contain border border-gray-100 px-1 py-0.5"
                    />
                    <div className="w-full flex flex-col gap-0.5">
                        <span className="text-llg font-medium">{value.number || value?.account_number}</span>
                        <span className="text-lxs text-gray-700">{value.bank_name}</span>
                    </div>
                </div>
                {!disabled && <div className="flex items-center ">
                    <ButtonIcon
                        icon="refresh-outline"
                        size="xs"
                    />
                </div>}
            </div>
            : <span></span>
        }
    </Dropdown>
})

interface ICustomerProps {
    onSelect?: (item: BankAccountModel) => void;
    data?: any;
    value?: any;
}
const SelectBankUserVendor = observer(({ onSelect, data, value }: ICustomerProps) => {
    const [bank, setBank] = useState<any[]>([])
    const [t, i18n, ready] = useTranslation('payment-order')
    const [isRefresh, setRefresh] = useState(false)

    useMemo(async () => {
        if (data) {
            setBank(data)
        }
    }, [data])


    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-full h-[230px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="w-full h-full flex-col flex space-x-1 overflow-y-auto">
                <div className="z-20 w-full flex rounded-b flex-col"
                >
                    {bank && bank?.length > 0 &&
                        bank?.map((item, index) =>
                            <button
                                onClick={() => onSelectItem(item)}
                                key={index} className={classNames("text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5",
                                    { 'bg-gray-50 border-b border-gray-100': item?.id === value?.id }
                                )}>
                                <div className="w-full flex items-center gap-2">
                                    <ImageView
                                        src={item.bank_logo}
                                        className="w-[70px] h-[36px] flex-none object-contain border border-gray-100 px-1 py-0.5"
                                    />
                                    <div className="w-full flex flex-col items-start gap-0.5">
                                        <span className="text-llg font-medium">{item.account_number}</span>
                                        <span className="text-lxs text-gray-700">{item.bank_name}</span>
                                    </div>
                                </div>
                            </button>
                        )
                    }
                    {isRefresh && bank?.length === 0 && <div className="w-full h-[230px] flex items-center justify-center">
                        <Spin />
                    </div>}
                    {!isRefresh && bank?.length === 0 && <div className="w-full h-[230px] flex items-center justify-center">{t('no_data')}</div>}
                </div>
            </div >
        </div >

    );
})

