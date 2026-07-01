import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
interface IProps {
    period: string;
    levelId: string;
    levelIdFirst: string;
}
export const ItemTotalRate = observer(({ levelId, period, levelIdFirst }: IProps) => {
    const { data } = useConversitionRateContext();
    let total = 0;
    let totalFirst = 0;
    Object.values(data.rowData).map((items, index) => {
        let itemsWithPeriod = items.find(x => String(x.period) === String(period));
        let itemWithLevel = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelId));
        total += itemWithLevel?.level_count || 0;
    });
    Object.values(data.rowData).map((items, index) => {
        let itemsWithPeriod = items.find(x => String(x.period) === String(period));
        let itemWithLevel = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelIdFirst));
        totalFirst += itemWithLevel?.level_count || 0;
    });

    return (
        <div>
            {totalFirst !== 0 ?
                <span>{(total / totalFirst * 100).toFixed(2)}%</span>
                :
                <span>-</span>
            }
        </div>
    );
});
