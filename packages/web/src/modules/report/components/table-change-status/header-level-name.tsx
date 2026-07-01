import { useTableTransitionStateContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
interface IProps {
    context?: any;
}
export const HeaderLevelName = observer(({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const { data } = useTableTransitionStateContext();
    return (
        <div className='flex flex-row'>
            {data.tableheader?.map((item, index) =>
                <div key={index} className="w-[100px] h-[40px] bg-blue-50 border-r flex justify-center items-center">
                    <span className="text-border-x">{item.short_name} </span>
                </div>
            )}
        </div>
    );
});
