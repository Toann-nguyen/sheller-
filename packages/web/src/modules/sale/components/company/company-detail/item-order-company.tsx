import { currencyFormat } from 'core-common';
import { CompanyDetailOrderModel } from 'core-model';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';

interface IProps {
    item: CompanyDetailOrderModel;
    index: number;
}

export const ItemOrderCompany = observer((props: IProps) => {
    const { item, index } = props;
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div key={index} className='flex flex-row w-full h-10 items-center  border-b'>
            <span className='w-[53px] px-3 flex-none'>{index + 1}</span>
            <span className='w-[20%] px-3'>{item?.code}</span>
            <span className='w-[15%] px-3'>{moment(item?.created_at).format('DD/MM/YYYY')}</span>
            <span className='w-full px-3'>{item?.created_by_name}</span>
            {/* <span className='w-[15%] px-3'>{item?.value_total}</span> */}
            <span className='w-[15%] px-3'>{currencyFormat(Number(item?.value_total))}</span>
            
            <span className='w-[15%] px-3'>{item?.status}</span>
        </div>
    );
});
