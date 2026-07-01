import { ICountingUnit } from 'core-server';
import { cacheService } from 'core-service';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox } from 'web-components';

interface IProps {
    item?: [];
}

export const DropdownSelectUnits = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [search, setSearch] = useState<string>();
    const [listUnit, setListUnit] = useState<ICountingUnit[]>();
    const counting_units = cacheService.counting_units;
    return (
        <div className='flex flex-col h-full w-full'>
            <div className='w-full pt-2 pl-2 pr-[17px]'>
                <input
                    placeholder={t('search') || ''}
                    className='w-full flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-2 h-7 rounded border-[1px]
                        border-gray-100 text-lxs placeholder:text-black'
                    value={search}
                    onChange={(e) => { }}
                />
            </div>
            <div className='w-full px-2 py-1 border-b border-gray-100'>
                <div className='flex flex-row items-center w-full hover:bg-gray-50'>
                    <CheckBox
                        onChange={() => {
                        }}
                    />
                    <span className='text-md text-gray-900'>{t('select_all')}</span>
                </div>
            </div>
            <div className='flex flex-col h-[153px] w-full space-y-2 overflow-y-auto px-2 pt-1 pb-2'>
                {counting_units.map((item: ICountingUnit, index: number) => (
                    <div key={index} className='flex flex-row items-center w-full hover:bg-gray-50'>
                        <CheckBox
                            onChange={() => {
                            }}
                        />
                        <span className='text-md text-gray-900'>{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
});
