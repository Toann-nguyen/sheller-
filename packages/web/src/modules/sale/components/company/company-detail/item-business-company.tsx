import { CompanyDetailFieldOfActivityModel } from 'core-model';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
    item: CompanyDetailFieldOfActivityModel;
    index?: number;
}

export const ItemBusinessCompanyDetail = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    console.log('item', item);
    return (
        <div className='flex flex-row w-full items-center border-b py-2'>
            <span className='w-[110px] px-3 flex-none'>{item?.ma_nganh}</span>
            <span className='w-full px-3'>{item?.ten_nganh}</span>
        </div>
    );
});
