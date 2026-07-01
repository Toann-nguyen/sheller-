import React from 'react';
import { Colors } from 'web-assets';
import { IconBase } from './icon-base';
interface IProps {
    label?: string;
    className?: string;
    checked?: boolean;
    onChange?: (value, e: Event) => void;
    primary?: boolean;
    disabled?: boolean;
}
export const CheckBox = (props: IProps) => {
    const [selected, setSelected] = React.useState(props.checked);
    React.useEffect(() => {
        if (props.checked) setSelected(true);
        else {
            setSelected(false);
        }
    }, [props.checked]);
    const onChange = (value, e) => {
        setSelected(value);
        props.onChange && props.onChange(value, e);
    };
    return (
        <button
            disabled={props.disabled}
            onClick={(e) => onChange(!selected, e)}
            className={' flex-none  flex flex-row text-md items-center space-x-1 ' + props.className}
        >
            <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                {selected ? (
                    <IconBase
                        icon='checkbox-outline'
                        size={'12px'}
                        color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                    />
                ) : (
                    <IconBase icon='square' size={'12px'} color={Colors.gray[800]} />
                )}
            </div>
            {props.label && <span className='text-md text-gray-900'>{props.label}</span>}
        </button>
    );
};
