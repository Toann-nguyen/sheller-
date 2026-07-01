import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { MoneyAccountModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    item: MoneyAccountModel;
    onSelect: (item: MoneyAccountModel) => void;
    value?: MoneyAccountModel;
    disable?: boolean;
    classNameItem?: string;
}
export const ItemListAccountTransfer = observer(({ item, onSelect, value, disable, classNameItem }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const onSelectItem = (item) => {
        onSelect && onSelect(item)
    }
    return (
        <div
            className={`flex flex-col rounded-sm px-3 py-2 min-w-[343px] w-[25%] cursor-pointer border 
                ${value?.id === item?.id && !disable ? ' border-blue-600 bg-blue-50' : 'border border-gray-100 bg-white'}
                ${!disable && 'hover:shadow-md'}
                ${classNameItem}
                `}
            onClick={() => { !disable && onSelectItem(item) }}
        >
            <div className="w-full flex flex-row gap-2">
                {item?.payment_methods?.length === 1 && item?.payment_methods?.[0]?.code === "CASH" ?
                    <div className="w-[88px] h-[46px] flex items-center justify-center bg-gray-50 flex-none">
                        <IconBase icon="uploadimage-outline" size={16} color={Colors.gray[300]} />
                    </div>
                    :
                    <ImageView src={item?.bank_logo} className={`bg-white border border-gray-100 flex-none px-0.5 py-1 w-[88px] h-[46px] object-cover ${disable && 'opacity-50'}`} />
                }
                <div className="w-full flex flex-col gap-1">
                    <span className={`text-lmd ${disable ? "text-gray-300" : "text-gray-700"} line-clamp-1`}>{item?.owner}</span>
                    <span className={`text-lmd ${disable ? "text-gray-300" : "text-gray-700"}`}>{item?.number}</span>
                </div>
            </div>
            <div className="w-full flex items-center justify-between mt-1">
                <span className={`text-lxs ${disable ? "text-gray-300" : "text-gray-500"}`}>{item?.account_type?.text}</span>
                <span className={`text-lmd font-medium ${disable ? "text-gray-300" : "text-gray-900"}`}>{currencyFormat(Number(item?.balance))} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    )
})