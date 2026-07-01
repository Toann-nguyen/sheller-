import { PackingRequirementsWarehouseContext, PackingRequirementsWarehouseContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectEmployeeContainer } from 'src/based/containers/select-employee';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const FilterSelectPackingRequirementWarehouse = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory');
    const { filter, onRefresh, setFilter } = useContext(PackingRequirementsWarehouseContext) as PackingRequirementsWarehouseContextType;
    const [showAll, setAll] = useState(true);

    return (
        <div className='flex flex-row space-x-[10px] w-full items-center'>
            {showAll && filter?.users?.length === 0 && (
                <div className='flex flex-col items-start'>
                    <button
                        className='pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50'
                        onClick={() => {
                            setAll(false);
                        }}
                    >
                        <span className='text-lmd text-blue-600'>{t('any')}</span>
                        <div className='border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1'>
                            <IconBase icon='close-outline' size={'12px'} color={Colors.blue[600]} />
                        </div>
                    </button>
                </div>
            )}
            {filter?.users?.length! > 0 && (
                <div className='gap-2 flex flex-row'>
                    {filter?.users?.map((item, index) => (
                        <div
                            key={index}
                            className='relative w-full flex items-center text-ellipsis pl-2 pr-[11px] py-1 rounded-full bg-blue-50 space-x-1.5'
                        >
                            <span className='line-clamp-1 text-blue-600'>{item.fullname}</span>
                            <button
                                onClick={() => {
                                    
                                }}
                                className='border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1'
                            >
                                <IconBase icon='close-outline' size={'12px'} color={Colors.blue[600]} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
            {!showAll && (
                <SelectEmployeeContainer
                    isFirstSearch={filter?.users?.length === 0}
                    onSelect={(item) => {
                    }}
                    onBlur={() => {
                        if (filter?.users?.length === 0) {
                            setAll(true);
                        }
                    }}
                />
            )}
        </div>
    );
});
