import { CheckBox } from 'web-components';

interface IProps {
    onChange?: (checked: any, value: any) => void;
    name?: string;
    listItems?: any[];
    label?: any;
    vertical?: boolean;
    value?: any;
}

export const PolicyDistributionInputCheckbox = (props: IProps) => {
    const onChange = (value, item: any) => {
        if (props.onChange) {
            props.onChange(value, item.value);
        }
    };

    const checked = (value: any) => {
        const valueArray = props.value || [];
        return valueArray.includes(value);
    };

    return (
        <div className={`w-full flex flex-row ${props.vertical ? 'items-start' : 'item-center'}`}>
            <span className='w-[165px] flex items-center h-7 justify-end text-gray-900'>{props.label}:</span>
            <div
                className={`flex w-[700px] flex-wrap ${
                    props.vertical ? 'flex-col justify-start' : 'flex-row gap-x-3 '
                }`}
            >
                {props.listItems &&
                    props.listItems.map((item, index) => {
                        return (
                            <div className='flex flex-row items-center space-x-[6px]' key={index}>
                                <CheckBox
                                    primary={true}
                                    label={item.label}
                                    checked={checked(item.value)}
                                    onChange={(value) => onChange(value, item)}
                                    size='md'
                                />
                            </div>
                        );
                    })}
            </div>
        </div>
    );
};
