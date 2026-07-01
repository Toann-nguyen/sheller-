import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from 'classnames';
import React from 'react';
import { Colors } from 'web-assets';
import { IconBase } from './icon-base';
export interface RadioGroupValue {
    value: string | number;
    label: string;
    icon?: string;
    iconColor?: string;
    img?: string;
    children?: React.ReactNode;
}
interface IProps {
    data: RadioGroupValue[];
    value?: string | number;
    className?: string;
    onChange?: (value) => void;
    onClick?: () => void;
    vertical?: boolean;
    primary?: boolean;
    disabled?: boolean;
    size?: "xs" | "medium";
    renderValue?: (value) => React.ReactNode;
}
export const RadioGroup = (props: IProps) => {
    // const [selected, setSelected] = React.useState(props.value)
    // React.useEffect(() => {
    //     if (props.value)
    //         setSelected(props.value)
    // }, [props.value])
    let iconSize = "12px";
    if (props.size === "xs") {
        iconSize = "16px";
    }
    const onChange = (value) => {
        // setSelected(value)
        props.onChange && props.onChange(value)
    }
    return (
        <div className={classNames(" group2 ",
            { "flex-col ": props.vertical },
            { "space-x-3 flex": !props.vertical },

        ) + " " + props.className}
        >
            {props.data.map((item, index) =>
                <div key={index}>
                    <button onClick={(e) => {
                        onChange(item.value)
                        props.onClick && props.onClick()
                        e.stopPropagation()
                    }}
                        disabled={props.disabled}
                        className="flex items-center space-x-1 justify-start" key={index}
                        >
                        <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                            {props.value !== item.value ?
                                <Icon path={mdiRadioboxBlank}
                                    size={iconSize} color={Colors.gray[800]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={iconSize} color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                                />
                            }
                        </div>

                        <div className='flex space-x-1 items-center'>
                            {item.icon &&
                                <IconBase icon={item.icon} color={item.iconColor} size={"14px"} />
                            }
                            {item.img &&
                                <img src={item.img} className="w-3 h-3" />
                            }
                            <span className={props.value === item.value ? "text-black text-md" : "text-gray-900 text-md"}>{props.renderValue ? props.renderValue(item.label) : item.label}</span>
                        </div>
                    </button>
                    {props.value === item.value && item.children &&
                        <div onClick={(e) => e.stopPropagation()}>
                            {item.children}
                        </div>
                    }
                </div>
            )}
        </div>
    )
}

