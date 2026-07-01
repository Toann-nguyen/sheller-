import classNames from "classnames";
import { LEVEL_AGENCY_DISTRIBUTION_TYPE } from "core-model";
import { ListAgencyDistributionContext, ListAgencyDistributionContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "src/based/components/common";
import { Colors } from "web-assets";


export const AgencyDistributionFilterDefault = observer(() => {
    const [t] = useTranslation('distribution-agency');

    const {filter, onRefresh, setFilter, isShowFilter } = useContext(ListAgencyDistributionContext) as ListAgencyDistributionContextType;
    const dataFilter = [
        {
            id: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_DISTRIBUTION_ONE,
            label: t('level_distributor_one'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
        {
            id: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_MEMBER_COMPANY,
            label: t('level_member_company'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
        {
            id: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_AGENCY_ONE,
            label: t('level_agency_one'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
        {
            id: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_AGENCY_TWO,
            label: t('level_agency_two'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
        {
            id: LEVEL_AGENCY_DISTRIBUTION_TYPE.LEVEL_CTV,
            label: t('level_ctv'),
            color: Colors.blue[50],
            colorText: Colors.blue[600],
        },
    ];

    const onSelectStatus = (key) => {
        if (!filter.level.includes(key)) {
            filter.level.push(key);  // Thêm `key` vào mảng nếu chưa có
        } else {
            filter.level = filter.level.filter(item => item !== key);  // Xóa `key` khỏi mảng nếu đã có
        }
        onRefresh();
    }
    
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('level')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center bg-blue-50 justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.level?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.level?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.level?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.level?.includes(item.id) }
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