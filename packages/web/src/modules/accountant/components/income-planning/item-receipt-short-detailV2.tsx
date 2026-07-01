import { currencyFormat } from 'core-common'
import { BillType, InCommingPlanModel } from 'core-model'
import moment from 'moment'
import { useTranslation } from 'react-i18next'

interface IProps {
    item?: InCommingPlanModel
}

export const ItemReceiptShortDetailV2 = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });

    const dataFilter = [
        {
            id: BillType.NOT_YET_DONE,
            label: t('not_yet_done'),
        },
        {
            id: BillType.OVERDUE,
            label: t('overdue'),
        },
        {
            id: BillType.RECONCILIATION,
            label: t('reconciliation'),
        },
        {
            id: BillType.RECONFIRM,
            label: t('reconfirm'),
        },
        {
            id: BillType.DONE,
            label: t('done'),
        },
        {
            id: BillType.FAIL,
            label: t('fail'),
        },
        {
            id: BillType.CANCEL,
            label: t('cancel'),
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
