import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { InputEditing } from 'web-components';

interface IProps {
    label: string;
    size: 'large' | 'medium';
    placeholder: string;
    value?: string;
    error?: string;
    errorCheckPassword?: string;
    onChange: (value?: string) => void;
}

export const InputLabel = (props: IProps) => {
    const [t, i18n, ready] = useTranslation('address-pos', { keyPrefix: 'create_address_pos' });

    return (
        <div className='w-full flex flex-row space-x-2'>
            <div className='w-[130px] flex-none flex flex-row justify-end '>
                <span className={classNames({ 'text-llg font-medium': props.size == 'large' })}>{props.label}:</span>
            </div>
            <div className='w-full'>
                <InputEditing
                    className={classNames(
                        'font-normal',
                        { 'text-llg font-medium': props.size == 'large' },
                        { 'text-gray-500 font-normal': !props.value }
                    )}
                    value={props.value}
                    placeholder={props.placeholder}
                    autoFocus={!props.value ? true : false}
                    onChange={props.onChange}
                    onBlur={() => {}}
                />
                {props.error && <span className=' font-normal text-lsm text-red-300'>{t(props.error)}</span>}
            </div>
        </div>
    );
};
