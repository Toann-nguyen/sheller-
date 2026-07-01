import { EXPENSE_BILL_STATUS, SPENDING_PLANNING_PERIODIC } from "core-model";
import { ExpenditureBillTransferMoneyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    context: any
}

const LIST_STATUS = [
    {
        key: EXPENSE_BILL_STATUS.WAIT_TRANSFER_MONEY,
        label: 'wait_transfer_money',
        textColor: 'text-orange-400',
        bgColor: 'bg-orange-50'
    },
    {
        key: EXPENSE_BILL_STATUS.DONE,
        label: 'done',
        textColor: 'text-green-500',
        bgColor: 'bg-green-50'
    }

]

const dataFilter = [
    {
        id: SPENDING_PLANNING_PERIODIC.PERIODIC,
        label: 'allocation',
    },
    {
        id: SPENDING_PLANNING_PERIODIC.NOT_PERIODIC,
        label: 'un_allocation',
    },
];

export const ExpenditureBillTransferMoneyFilterDefaultContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { setCreate, filter, onRefresh, setShowFilter, isShowFilter } = useContext(context) as ExpenditureBillTransferMoneyContextType;

    const onTriggerFilter = () => {
        onRefresh()
    }
    const onUnSortFilter = () => {
        // onRefresh()
        filter.status = [
            EXPENSE_BILL_STATUS.WAIT_TRANSFER_MONEY

        ]
        setShowFilter(false)
        onRefresh()
    }

    return <div className="flex flex-col w-full h-auto px-3 border-t border-gray-100 pt-2">
        <div className="flex gap-2 mb-2">
            <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
                <span>{t("status")}:</span>
            </div>
            {
                LIST_STATUS?.map(item => (
                    <button
                        key={item.key}
                        className={`flex items-center justify-center py-1 px-2.5 rounded-full ${filter?.status?.includes(item.key) ? item.bgColor : 'bg-gray-100'} `}
                        onClick={() => {
                            if (filter?.status?.includes(item.key)) {
                                filter.status = filter.status.filter(x => x !== item.key)
                            } else {
                                filter.status = [...filter.status, item.key]
                            }
                            onRefresh()
                        }}
                    >
                        {/*    */}
                        <span
                            className={`text-lmd  ${filter?.status?.includes(item.key) ? item.textColor : 'text-gray-500'}`}
                        >
                            {t(item.label)}
                        </span>
                    </button>
                ))
            }
        </div>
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