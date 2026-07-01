import { mdiCheckboxBlankCircleOutline, mdiCheckboxMarkedCircle, mdiCheckCircleOutline, } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Colors } from 'web-assets';
interface IProps {
    label?: string;
    className?: string;
    checked?: boolean;
    onChange?: (value, e: Event) => void;
    primary?: boolean;
    secondary?: boolean;
    iconVariant?: "outline" | "filled";
    disabled?: boolean;
    size?: "xs" | "medium";
    // shadow
}
export const CheckMark = (props: IProps) => {
    const onChange = (value, e) => {
        props.onChange && props.onChange(value, e);
    };
    let sizeClass = "w-10 h-10";
    let iconSize = "20px";
    if (props.size === "xs") {
        sizeClass = "w-7 h-7";
        iconSize = "14px";
    }

    let iconVariantLocal = "filled"
    if (props.iconVariant) {
        iconVariantLocal = props.iconVariant
    }

    const returnColors = () => {
        if (props.primary) {
            return Colors.blue[500]
        } else if (props.secondary) {
            return Colors.green[500]
        } else {
            return Colors.gray[800]
        }
    }

    return (
        <button
            disabled={props.disabled}
            onClick={(e) => onChange(!props.checked, e)}
            className={' flex-none  flex flex-row text-md items-center space-x-1 ' + props.className}
        >
            <div className={'flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full ' + sizeClass}>
                {!props.checked ?
                    <Icon path={mdiCheckboxBlankCircleOutline}
                        size={iconSize} color={Colors.gray[800]}
                    />
                    :
                    <Icon path={iconVariantLocal === "filled" ? mdiCheckboxMarkedCircle : mdiCheckCircleOutline}
                        size={iconSize} color={returnColors()}
                    />
                }
            </div>
            {props.label && <span className='text-md text-gray-900'>{props.label}</span>}
        </button>
    );
};
