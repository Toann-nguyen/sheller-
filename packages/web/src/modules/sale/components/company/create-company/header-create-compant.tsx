import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

interface IProps {
}

export const HeaderCreateCompany = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'create' });
    return (
        <div className='w-full h-12 flex-none flex flex-row justify-between px-3 border-b border-gray-100 items-center '>
            <span className='font-medium text-llg'>{t('title')}</span>
        </div>
    );
});
