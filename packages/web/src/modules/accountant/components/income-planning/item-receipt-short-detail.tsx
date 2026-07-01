import { currencyFormat } from 'core-common'
import { BillType } from 'core-model'
import { observer } from 'mobx-react'
import moment from 'moment'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CheckBox } from 'web-components'

interface IProps {
    item?: any
    showCheckBox?: boolean
}

export const ItemReceiptShortDetail = observer(({ item, showCheckBox = false }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const [check, setIsCheck] = useState(false)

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
            label: t('reject'),
        },
        {
            id: BillType.CANCEL,
            label: t('cancel'),
        },
    ];

    return (
        <div className='flex flex-row gap-10 text-xs items-center justify-between w-full'>
            <div className='flex flex-row items-center gap-2'>
                {showCheckBox && <CheckBox
                    checked={item?.isCheck}
                    disabled={(item.status == BillType.OVERDUE || item.status == BillType.NOT_YET_DONE) ? false : true}
                    onChange={() => item!.isCheck = !item?.isCheck}
                    className='flex-none'
                    size='xs'
                />}
                <span>{item?.expected_date ? moment(item?.expected_date).format("DD/MM/YYYY") : ""}</span>
            </div>
            <span>{currencyFormat(Number(item?.expected_amount))}</span>
            <span>{dataFilter.find(el => el.id == item?.status)?.label}</span>
        </div>
    )
})
