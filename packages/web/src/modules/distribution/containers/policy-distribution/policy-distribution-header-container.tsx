import { PolicyDistributionContextType } from 'core-modules';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any;
}

export const PolicyDistributionHeaderContainer = (props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { isCreate, setCreate } = useContext(props.context) as PolicyDistributionContextType;
    return (
        <div className='w-full flex flex-row justify-between px-3 py-2 border-b border-gray-100 items-center '>
            <span className='font-medium text-llg'>{t('policy_list')}</span>
            {!isCreate && (
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new_policy')!}
                    size='xs'
                    type='button'
                    template='ActionBlueOutline'
                    onClick={() => setCreate(true)}
                />
            )}
        </div>
    );
};
