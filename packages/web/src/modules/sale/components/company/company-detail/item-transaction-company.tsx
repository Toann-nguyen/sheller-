import { BillType, CompanyDetailTransactionModel } from 'core-model';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';

interface IProps {
    item: CompanyDetailTransactionModel;
    index: number;
}

export const ItemTransactionCompanyDetail = observer((props: IProps) => {
    const { item, index } = props;
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    return (
        <div key={index} className='flex flex-row w-full h-10 items-center border-b'>
            <span className='w-[53px] px-3 flex-none'>{index + 1}</span>
            <span className='w-[15%] flex-none px-3'>{item?.created_at && moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span className='w-full px-3'>{item.descriptions}</span>
            <span className='w-[15%] flex-none px-3'>{Number(item.status) == BillType.DONE && t("complete")}</span>
            <span className='w-[15%] flex-none px-3'>{item.created_by_name}</span>
            <span className='w-[15%] flex-none px-3'>{item.payer_name}</span>
        </div>
    );
});
