import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { InputEditing } from 'web-components';

interface IProps {
    label: string;
    size: 'large' | 'medium';
    placeholder: string;
    value?: string;
    error?: string;
    onChange: (value?: string) => void;
}

export const InputLabel = (props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'location_management' });
    return props.size == 'large' ? (
        <div className='w-full flex flex-row space-x-2'>
            <div className='w-[120px] flex-none flex flex-row justify-end '>
                <span className='text-llg font-medium'>{props.label}:</span>
            </div>
            <div className='w-full'>
                <InputEditing
                    className={classNames('text-llg font-medium', {'text-gray-500': !props.value})}
                    value={props.value}
                    placeholder={props.placeholder}
                    autoFocus = {!props.value ? true : false}
                    onChange={props.onChange}
                    onBlur={() => {}}
                />
                {props.error && <span className=' font-normal text-lsm text-red-300'>{t(props.error)}</span>}
            </div>
        </div>
    ) : (
        <div className='w-full flex flex-row space-x-2'>
            <div className='w-[120px] flex-none flex flex-row justify-end '>
                <span className='text-md'>{props.label}:</span>
            </div>
            <div className='w-full'>
                <InputEditing
                    className={classNames('font-normal', {'text-gray-500': !props.value})}
                    value={props.value}
                    placeholder={props.placeholder}
                    autoFocus = {!props.value ? true : false}
                    onChange={props.onChange}
                    onBlur={() => {}}
                />
                {props.error && <span className=' font-normal text-lsm text-red-300'>{t(props.error)}</span>}
            </div>
        </div>
    );
};
