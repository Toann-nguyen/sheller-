import { GroupKPISalesContext, GroupKPISalesContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

export const GroupKPISaleFilterDefault = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });
    const { filter, onRefresh, } = useContext(GroupKPISalesContext) as GroupKPISalesContextType;


    const onSelectStatus = (key) => {
        if (!filter.status) {
            filter.status = key;
        } else {
            if (filter?.status?.includes(key)) {
                let index = filter.status.indexOf(`${key},`)
                filter.status = index >= 0 ? filter.status.replace(`${key},`, '') : filter.status.replace(key, '')
            } else {
                filter.status = `${filter.status},${key}`;
            }
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            {/* <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>KPI:</span>
                <div className='flex flex-row items-center space-x-2'>
                </div>
            </div> */}
        </div>
    );
});
