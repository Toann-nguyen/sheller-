import { AutomaticOrderContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any
}

export const AutomaticOrderHeader = (({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order');
    const {  setCreate,  } = useContext(context) as AutomaticOrderContextType;

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('title')}</span>
            <div className='flex flex-row space-x-4'>
              
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add') || ''}
                    size='xs'
                    onClick={() => setCreate(true)}
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    );
});
