import { currencyFormat } from 'core-common'
import { IOrder } from 'core-server'
import { observer } from 'mobx-react'
import moment from 'moment'

interface IProps {
    item?: IOrder
}

export const ItemOrderShortDetail = observer(({ item }: IProps) => {
    return (
        <div className='flex flex-row gap-10 text-xs w-full'>
            <span className='flex-1'>{item?.code}</span>
            <span className='flex-none'>{moment(item?.created_at).format("DD/MM/YYYY")}</span>
            <span className='flex-1'>{currencyFormat(Number(item?.value_total))}</span>
            <span className='flex-1'>{item?.status}</span>
        </div>
    )
})
