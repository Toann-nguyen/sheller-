import { IndustryModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    item: IndustryModel;
    index: number;
}

export const ItemBussinessInVendor = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    return (
        <div className='flex flex-row w-fullitems-center border-b py-2'>
            <span className='w-[110px] px-3 flex-none'>{item?.code}</span>
            <span className='w-full px-3'>{item?.industry}</span>
        </div>
    );
});
