import { observer } from 'mobx-react';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
interface IProps {
}

export const AccountantHeaderBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('payment', { keyPrefix: "list" });
    const divRef = useRef<HTMLDivElement>(null)

    return (
        <div>
            <div className='h-12 px-3 flex justify-between items-center border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('title')}</span>

            </div>
        </div>
    );
});
