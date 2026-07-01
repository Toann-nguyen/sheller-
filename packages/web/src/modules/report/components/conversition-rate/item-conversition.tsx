import { useConversitionRateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { ItemInLevel } from './item-in-level';
interface IProps {
}
export const ItemConversition = observer(({ }: IProps) => {
    const { data } = useConversitionRateContext();
    return (
        <div className='flex flex-col'>
            <div className='flex flex-row'>
                {data.viewType.map((item, index) =>
                    <ItemInLevel period={item} key={index} />
                )}
            </div>
        </div>
    );
});
