import { currencyFormat } from 'core-common'
import { ExpenditureType, SpendingPlanModel } from 'core-model'
import moment from 'moment'
import { useTranslation } from 'react-i18next'

interface IProps {
    item?: SpendingPlanModel
}

export const ItemExpenseShortDetail = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });

    const dataFilter = [
        {
            id: ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
            label: t('watting_transfer'),
        },
        {
            id: ExpenditureType.EXPENSE_SHEET_COMPLETE,
            label: t('done'),
        },
    ];

    return (
        <div className='flex flex-row text-xs w-full gap-2'>
            <div className='flex-1'>{item?.code}</div>
            <div className='flex-1'>{moment(item?.finish_day).format("DD/MM/YYYY")}</div>
            <div className='flex-1'>{currencyFormat(Number(item?.amount))}</div>
            <div className='flex-1'>{dataFilter.find(el => el.id == item?.status)?.label}</div>
        </div>
    )
}
