import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    onChange?: (value: any) => void;
    name?: string;
    listItems?: any[];
    label?: any;
    vertical?: boolean;
    value?: any;
    disabled?: boolean;
    size?: 'xs' | 'medium';
}

export const PolicyDistributionRadio = (props: IProps) => {
    const onChange = (value) => {
        if (props.onChange) {
            props.onChange(value);
        }
    };

    let iconSize = '12px';
    if (props.size === 'xs') {
        iconSize = '16px';
    }

    return (
        <div className={`w-full flex flex-row ${props.vertical ? 'items-start' : 'item-center'}`}>
            <span className='w-[165px] text-gray-900 h-7 flex items-center justify-end'>{props.label}:</span>
            <div
                className={`flex w-[700px] flex-wrap ${
                    props.vertical ? 'flex-col justify-start' : 'flex-row gap-x-3 '
                }`}
            >
                {props.listItems &&
                    props.listItems.map((item, index) => {
                        return (
                            <div className='flex flex-row items-center space-x-1' key={index}>
                                <button
                                    onClick={(e) => {
                                        onChange(item.value);
                                        e.stopPropagation();
                                    }}
                                    disabled={props.disabled}
                                    className='flex items-center space-x-1 justify-start'
                                    key={index}
                                >
                                    <div className='w-7 h-7 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                        {props.value !== item.value ? (
                                            <IconBase icon={'round'} size={16} color={Colors.gray[800]} />
                                        ) : (
                                            <IconBase icon={'active'} size={16} color={Colors.blue[600]} />
                                        )}
                                    </div>
                                </button>
                                <span className='text-gray-900'>{item.label}</span>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};
