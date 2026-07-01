import { CompanyDetailContactPointModel } from 'core-model';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
    item: CompanyDetailContactPointModel;
    index: number;
}

export const ItemContactCompanyDetail = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { item, index } = props;
    return (
        <div className='flex flex-row w-full h-10 items-center border-b'>
            <span className='w-[53px] px-3 flex-none'>{index + 1}</span>
            <span className='w-[15%] flex-none px-3'>{item?.name}</span>
            <span className='w-[15%] flex-none px-3'>{item?.phone}</span>
            <span className='w-[15%] flex-none px-3'>{item?.email}</span>
            <span className='w-full px-3'>{item?.address}</span>
            <span className='w-[15%] flex-none px-3'>{item?.position}</span>
        </div>
    );
});
