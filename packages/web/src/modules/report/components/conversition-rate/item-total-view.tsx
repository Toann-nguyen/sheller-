import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
interface IProps {
    period: string;
    levelId: string;
}
export const ItemTotalView = observer(({ levelId, period }: IProps) => {
    const { data } = useConversitionRateContext();
    let total = 0;
    Object.values(data.rowData).map((items, index) => {
        let itemsWithPeriod = items.find(x => String(x.period) === String(period));
        let itemWithLevel = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelId));
        total += itemWithLevel?.level_count || 0;
    });

    return (
        <div>
            {(total / Object.keys(data.rowData).length).toFixed(2)}
        </div>
    );
});
