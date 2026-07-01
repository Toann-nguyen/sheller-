import { Colors } from 'web-assets';
import { IconBase } from './icon-base';
interface IProps {
    label?: string;
    className?: string;
    checked?: boolean;
    onChange?: (value, e: Event) => void;
    color?: "green" | "orange";
    disabled?: boolean;
    size?: "xs" | "medium";
}
export const CheckMarkOutline = (props: IProps) => {
    const onChange = (value, e) => {
        props.onChange && props.onChange(value, e);
    };
    let sizeClass = "w-10 h-10";
    let iconSize = "20px";
    if (props.size === "xs") {
        sizeClass = "w-7 h-7";
        iconSize = "14px";
    }

    let colors = Colors.gray[800]
    if (props.color === "green") {
        colors = Colors.green[600]
    }
    if (props.color === "orange") {
        colors = Colors.orange[600]
    }

    return (
        <button
            disabled={props.disabled}
            onClick={(e) => onChange(!props.checked, e)}
            className={' flex-none  flex flex-row text-md items-center space-x-1 ' + props.className}
        >
            <div className={'flex flex-none justify-center items-center hover:bg-gray-100 active:bg-gray-100 active:border-gray-300 active:border rounded-full ' + sizeClass}>
                {!props.checked ?
                    <IconBase icon={"verified-outline"}
                        size={iconSize} color={Colors.gray[800]}
                    />
                    :
                    <IconBase icon={"verified-outline"}
                        size={iconSize} color={colors}
                    />
                }
            </div>
            {props.label && <span className='text-md text-gray-900'>{props.label}</span>}
        </button>
    );
};
