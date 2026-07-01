import { OrderWithColectionPlanProvider, useOrderWithColectionPlanContext } from 'core-modules'
import { observer } from 'mobx-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ListOrderMissingPlan } from './list-order-missing-plan'
import { FilterOrderToolbarCustom } from './order/filter-order-toolbar-custom'
import { OrderTableTile } from './order/order-table-title'

interface IProps {
    setIsHidden?: (value: boolean) => void
}

export const OrderMissingCollectionPlan = observer(({ setIsHidden }: IProps) => {
    return (
        <OrderWithColectionPlanProvider>
            <OrderListMissingPlnam setIsHidden={setIsHidden} />
        </OrderWithColectionPlanProvider>
    )
})

const OrderListMissingPlnam = observer(({ setIsHidden }) => {
    const { data } = useOrderWithColectionPlanContext()
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    useEffect(() => {
        if (data.length > 0 && setIsHidden) setIsHidden(false)
    }, [data.length > 0, setIsHidden])

    return (
        <>
            {data.length > 0 && <div className="w-full min-h-[300px]">
                <div className='w-full h-full'>
                    <FilterOrderToolbarCustom />
                    <OrderTableTile />
                    <ListOrderMissingPlan />
                </div>
            </div>}
        </>
    )
})
