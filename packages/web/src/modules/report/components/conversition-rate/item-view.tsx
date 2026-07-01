import classNames from 'classnames';
import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
interface IProps {
    period: string;
    levelId: string;
    idx: number;
}
export const ItemView = observer(({ period, levelId, idx }: IProps) => {
    const { t, } = useTranslation("ratio-change-report");
    const { data } = useConversitionRateContext();

    const renderItem = (date) => {
        let itemDate = data.rowData[date];
        let itemsWithPeriod = itemDate.find(x => String(x.period) === String(period));
        let itemWithLevel = itemsWithPeriod?.data.find(x => String(x.level_id) === String(levelId));
        return <div>
            {itemWithLevel ?
                <div>
                    {itemWithLevel?.level_count || 0}
                </div>
                :
                <span>0</span>
            }
        </div>
    }

    return (
        <div>
            {Object.keys(data.rowData).map((item, index) => (
                <div key={index} className={classNames("w-full h-[28px] border-r flex items-center justify-center border-b ",
                    { 'bg-green-50': idx === 0 },
                )}>
                    {renderItem(item)}
                </div>
            ))}
        </div>
    );
});
