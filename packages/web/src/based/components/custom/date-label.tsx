import classNames from 'classnames';
import moment from 'moment';
import { DatePickerAnt } from 'web-components';

interface IProps {
    label: string;
    size?: 'large' | 'medium';
    placeholder: string;
    value?: moment.Moment;
    error?: string;
    onChange: (value?: string) => void;
    maximumDate?: moment.Moment;
    minimumDate?: moment.Moment;
}

export const DateLabel = (props: IProps) => {

    return (
        <div className='w-full flex flex-row space-x-2 items-start'>
            <div className='w-[130px] flex-none flex flex-row justify-end '>
                <span className={classNames({ 'text-llg font-medium': props.size == 'large' })}>{props.label}:</span>
            </div>
            <div className='w-full'>
                <DatePickerAnt
                    onChange={(value?: moment.Moment | undefined) => { props.onChange(value?.toISOString()) }}
                    format={"DD/MM/YYYY"}
                    placeholder={props.placeholder}
                    maximumDate={props.maximumDate}
                    minimumDate={props.minimumDate}
                    value={props.value}
                />
                <div className='flex flex-col space-y-1'>
                    {props.error && <span className=' font-normal text-lsm text-red-300'>{props.error}</span>}

                </div>
            </div>
        </div>
    );
};
