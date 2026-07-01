import { TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_TYPE } from "core-model";
import { TransferWithdrawalMoneyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context: any
}

const LIST_FILTER_ADDVANCE = [
    {
        key: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL,
        label: 'personal'
    },
    {
        key: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY,
        label: 'enterprise'
    }
]

const LIST_TYPE = [
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL,
        label: 'bill',
        textColor: 'text-green-500',
        bgColor: 'bg-green-50'
    },
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT,
        label: 'internal_account',
        textColor: 'text-purple-500',
        bgColor: 'bg-purple-100'
    },
    {
        key: TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER,
        label: 'other_account',
        textColor: 'text-orange-400',
        bgColor: 'bg-orange-50'
    }
]

export const TransferWithdrawalMoneyFilterDefaultContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { setCreate, filter, onRefresh, setShowFilter, isShowFilter } = useContext(context) as TransferWithdrawalMoneyContextType;

    const onTriggerFilter = () => {
        onRefresh()
    }
    const onUnSortFilter = () => {
        // onRefresh()
        filter.type = [
            TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL,
            TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT,
            TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER,
        ]

        filter.receiver_type = [
            
        ]
        setShowFilter(false)
        onRefresh()
    }

    return <div className="flex flex-col w-full h-auto px-3 border-t border-gray-100 pt-2">
        <div className="flex gap-2 mb-2">
            <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
                <span>{t("transfer_money")}:</span>
            </div>
            {
                LIST_TYPE?.map(item => (
                    <button
                        key={item.key}
                        className={`flex items-center justify-center py-1 px-2.5 rounded-full ${filter?.type?.includes(item.key) ? item.bgColor : 'bg-gray-100'} `}
                        onClick={() => {
                            if (filter?.type?.includes(item.key)) {
                                filter.type = filter.type.filter(x => x !== item.key)
                            } else {
                                filter.type = [...filter.type, item.key]
                            }
                            onRefresh()
                        }}
                    >
                        {/*    */}
                        <span
                            className={`text-lmd  ${filter?.type?.includes(item.key) ? item.textColor : 'text-gray-500'}`}
                        >
                            {t(item.label)}
                        </span>
                    </button>
                ))
            }
        </div>
        {/* {isShowFilter || filter?.province?.length! >= 0 && */}
        {isShowFilter &&
            <div className='flex gap-2 mb-2'>
                <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                    <IconBase icon="profile-outline" size={"12px"} color={Colors.gray[500]} />
                    <span>{t("beneficiaries")}:</span>
                </div>
                {
                    LIST_FILTER_ADDVANCE?.map(item => (
                        <button
                            key={item.key}
                            className={`flex items-center justify-center py-1 px-2.5 rounded-full ${filter?.receiver_type?.includes(item.key) ? 'bg-blue-50' : 'bg-gray-100'} `}
                            onClick={() => {
                                if (filter?.receiver_type?.includes(item.key)) {
                                    filter.receiver_type = filter.receiver_type.filter(x => x !== item.key)
                                } else {
                                    filter.receiver_type = [...filter.receiver_type, item.key]
                                }
                            }}
                        >
                            {/*    */}
                            <span
                                className={`text-lmd  ${filter?.receiver_type?.includes(item.key) ? 'text-blue-600' : 'text-gray-500'}`}
                            >
                                {t(item.label)}
                            </span>
                        </button>
                    ))
                }
            </div>
        }
        {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
            <ButtonBase
                label={t('cancel_filter') || ''}
                size='xs'
                onClick={() => onUnSortFilter()}
                template='ActionBase'
            />
            <ButtonBase
                label={t("apply") || ""}
                size='xs'
                onClick={() => onTriggerFilter()}
                template={"ActionBlue"}
                iconLeft='complete'
            />
        </div>}
    </div>
})