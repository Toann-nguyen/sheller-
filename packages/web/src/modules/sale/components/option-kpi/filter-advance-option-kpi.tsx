import classNames from 'classnames';
import { TypeOptionKPI } from 'core-model';
import { ListOptionKPIsContext, ListOptionKPIsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { SelectEmployeeContainer } from 'web-container';

export const OptionKPIFilterAdvance = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { filter, onRefresh, } = useContext(ListOptionKPIsContext) as ListOptionKPIsContextType;
    const dataFilter = [
        {
            id: TypeOptionKPI.PERSONAL.toString(),
            label: t('kpi_personal'),
        },
        {
            id: TypeOptionKPI.GROUP.toString(),
            label: t('kpi_group'),
        },
    ];

    const onSelectStatus = (key) => {
        if (!filter.type) {
            filter.type = key;
        } else {
            if (filter?.type?.includes(key)) {
                let index = filter.type.indexOf(`${key},`)
                filter.type = index >= 0 ? filter.type.replace(`${key},`, '') : filter.type.replace(key, '')
            } else {
                filter.type = `${filter.type},${key}`;
            }
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('type_kpi')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.type?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.type?.includes(item.id) },
                            )}
                            onClick={() => {
                                onSelectStatus(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.type?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.type?.includes(item.id) },
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('created_by')}:</span>
                {filter?.users && filter?.users?.length > 0 && (
                    <div className='gap-2 flex flex-row flex-none'>
                        {filter?.users?.map((item, index) => (
                            <div
                                key={index}
                                className='relative flex-none flex items-center px-2 py-1 rounded-full bg-blue-50 space-x-1'
                            >
                                <span className='line-clamp-1 text-blue-600'>{item.fullname}</span>
                                <button
                                    onClick={() => {
                                        filter!.users = [];
                                    }}
                                    className=' w-4 flex items-center justify-center h-4 rounded-full'
                                >
                                    <IconBase icon='close-outline' size={12} color={Colors.blue[600]} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                {filter?.users?.length == 0 &&
                    <div className='flex flex-row items-center space-x-2'>
                        <SelectEmployeeContainer
                            excludeIds={filter?.users?.map((x) => x.id!)}
                            onSelect={(item) => {
                                filter!.users = [item];
                            }}
                        />
                    </div>
                }
            </div>
        </div>
    );
});
