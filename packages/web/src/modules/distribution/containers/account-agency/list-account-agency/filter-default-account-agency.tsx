import classNames from "classnames";
import { TYPE_ACCOUNT_AGENCY } from "core-model";
import { ListAccountAgencyContext, ListAccountAgencyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    context: any
}

export const AccountAgencyFilterDefaultContainer = observer(({
    context
}: IProps) => {
    const [t] = useTranslation('distribution-account-agency');

    const {filter, onRefresh, setFilter, isShowFilter } = useContext(ListAccountAgencyContext) as ListAccountAgencyContextType;
    const dataFilter = [
        {
            id: TYPE_ACCOUNT_AGENCY.INDIVIDUAL,
            label: t('individual'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
        {
            id: TYPE_ACCOUNT_AGENCY.ORGANIZATION,
            label: t('organization'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        }
    ];

    const onSelectStatus = (key) => {
        if (!filter.type.includes(key)) {
            filter.type.push(key);  // Thêm `key` vào mảng nếu chưa có
        } else {
            filter.type = filter.type.filter(item => item !== key);  // Xóa `key` khỏi mảng nếu đã có
        }
        onRefresh();  // Cập nhật lại dữ liệu khi thay đổi filter
    };
    
    
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('type')}</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center bg-blue-50 justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.type?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.type?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.type?.includes(item.id) },
                                    { 'text-blue-600': filter?.type?.includes(item.id) }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
})