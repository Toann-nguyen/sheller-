import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
interface IProps {
    period: string;
    levelId: string;
    levelIdFirst: string;
}
export const ItemRate = observer(({ period, levelId, levelIdFirst }: IProps) => {
    const { data } = useConversitionRateContext();

    const renderItem = (date) => {
        let itemDate = data.rowData[date];
        let itemsWithPeriod = itemDate.find(x => String(x.period) === String(period));
        let itemWithLevel = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelId));
        let itemWithLevelFirst = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelIdFirst));
        let rate = "0";

        if (!itemWithLevelFirst || itemWithLevelFirst?.level_count === 0) return <div>-</div>
        if (itemWithLevel && itemWithLevelFirst && itemWithLevelFirst?.level_count !== 0) {
            rate = ((itemWithLevel?.level_count || 0) / (itemWithLevelFirst?.level_count || 0) * 100).toFixed(2);
        }
        return <div>
            {rate}%
        </div>
    }

    return (
        <div>
            {Object.keys(data.rowData).map((item, index) => (
                <div key={index} className="w-full h-[28px] border-r flex items-center justify-center border-b border-gray-100">
                    {renderItem(item)}
                </div>
            ))}
        </div>
    );
});
