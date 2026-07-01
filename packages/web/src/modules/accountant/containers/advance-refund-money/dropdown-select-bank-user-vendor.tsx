import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ADVANCE_REFUND_MONEY_RECEIVER_TYPE } from "core-model";
import { AccountingAPI, IBill } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: any) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: any;
    onBlur?: () => void;
    exclude_ids?: string;
    placeholder: string;
    context?: any;
    receiver_type?: ADVANCE_REFUND_MONEY_RECEIVER_TYPE
}

export const DropdownSelectBankUserVendor = observer(({ onSelect, value, placeholder, context, data, receiver_type }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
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
                receiver_type={receiver_type}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {value &&
            <div className="w-full flex items-center gap-2">
                <ImageView
                    src={value.bank_logo}
                    className="w-[70px] h-[36px] flex-none object-contain border border-gray-100 px-1 py-0.5"
                />
                <div className="w-full flex flex-col gap-0.5">
                    <div className="flex items-center justify-between">
                        <span className="text-llg font-medium">{value.number || value?.account_number}</span>
                        <button className="text-gray-500 h-6 w-6 rounded-full hover:text-green-400 hover:bg-gray-50">
                            <IconBase icon="refresh-outline" size="12" color="currentColor" />
                        </button>
                    </div>

                    <span className="text-lxs text-gray-700">{value.bank_name}</span>
                </div>
            </div>
        }
    </Dropdown>
})

interface ICustomerProps {
    onSelect?: (item: IBill) => void;
    data?: any;
    value?: any;
    receiver_type?: ADVANCE_REFUND_MONEY_RECEIVER_TYPE
}
const SelectBankUserVendor = observer(({ onSelect, data, value, receiver_type }: ICustomerProps) => {
    // const { data, onClear } = useCreateCompanyContext();
    const [bank, setBank] = useState<any[]>([])
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
    const [isRefresh, setRefresh] = useState(false)
    useMemo(async () => {
        await setBank([])
        await setRefresh(true)
        let resApi;
        if (receiver_type === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF) {
            resApi = await AccountingAPI.getBankAccountUser(data?.id)
        }
        if (receiver_type === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR) {
            resApi = await AccountingAPI.getBankAccountVendor(data?.id)
        }
        if (resApi?.Status) {
            setBank(resApi?.Data.data)
        }
        await setRefresh(false)
    }, [value])


    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-full h-[230px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="w-full h-full flex-col flex space-x-1 ">
                <div id={"scrollableSelectBankUserVendors"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
                >
                    {bank?.length > 0 &&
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
