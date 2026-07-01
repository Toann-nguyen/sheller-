import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Colors } from 'web-assets';
interface IProps {
    className?: string;
    checked?: boolean;
    onChange?: (value, e: Event) => void;
    primary?: boolean;
    disabled?: boolean;
}
export const Radio = (props: IProps) => {
    const onChange = (value, e) => {
        props.onChange && props.onChange(value, e);
    };

    return (
        <button
            disabled={props.disabled}
            onClick={(e) => onChange(!props.checked, e)}
            className={' flex-none  flex flex-row ' + props.className}
        >
            {props.checked ?
                <Icon path={mdiRadioboxMarked}
                    size={"16px"} color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                />
                :
                <Icon path={mdiRadioboxBlank}
                    size={"16px"} color={Colors.gray[800]}
                />
            }
        </button>
    );
};
