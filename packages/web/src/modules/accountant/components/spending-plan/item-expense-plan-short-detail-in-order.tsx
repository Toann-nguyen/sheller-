import { currencyFormat } from 'core-common'
import { ExpenditureType, SpendingPlanModel } from 'core-model'
import moment from 'moment'
import { useTranslation } from 'react-i18next'

interface IProps {
    item?: SpendingPlanModel
}

export const ItemExpensePlanShortDetailInOrder = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });

    const dataFilter = [
        {
            id: ExpenditureType.UNPAY,
            label: t('not_yet_doneV2'),
        },
        {
            id: ExpenditureType.OVERDUE,
            label: t('overdue'),
        },
        {
            id: ExpenditureType.DONE,
            label: t('done'),
        },
        {
            id: ExpenditureType.CANCEL,
            label: t('cancel'),
        },
    ];

    return (
        <div className='flex flex-row gap-10 text-xs justify-between w-full'>
            <span>{item?.created_at ? moment(item?.created_at).format("DD/MM/YYYY") : ""}</span>
            <span>{currencyFormat(Number(item?.expected_amount))}</span>
            <span>{dataFilter.find(el => el.id == item?.status)?.label}</span>
        </div>
    )
}
