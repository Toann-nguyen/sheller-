import { Dropdown, MenuProps } from 'antd';
import classNames from 'classnames';
import { observer } from "mobx-react";
import { useState } from "react";
import { Colors } from 'web-assets';
import { IconBase } from '../common';

const ButtonTemplates = {
    ActionBase: {
        baseColor: Colors.black,
        baseClassName: "bg-white hover:bg-gray-50 focus:bg-white focus:border-blue-300 focus:border-1 ",
    },
    ActionBaseBorder: {
        baseColor: Colors.black,
        baseClassName: "bg-white hover:bg-gray-50 focus:bg-white focus:border-blue-300 focus:border border-1 ",
    },
    ActionBlue: {
        baseColor: Colors.blue[600],
        baseClassName: "bg-blue-600 hover:bg-blue-400 border-1 text-white hover:border-blue-400",
    },
    ActionBlueOutline: {
        baseColor: Colors.blue[600],
        baseClassName: "bg-white border-blue-600 hover:bg-blue-600 border text-blue-600 hover:text-white ",
    },
    ActionOrange: {
        baseColor: Colors.orange[400],
        baseClassName: "bg-orange-400 hover:bg-orange-400 border-1  text-white ",
    },
    ActionOrangeOutline: {
        baseColor: Colors.orange[400],
        baseClassName: "bg-white border-orange-400 hover:bg-orange-400 border text-orange-400 hover:text-white ",
    },
    ActionBgNone: {
        baseColor: Colors.orange[400],
        baseClassName: "",
    },
}

interface IProps {
    template?: 'ActionBase' | "ActionBaseBorder" | 'ActionBlue' | "ActionBlueOutline" | "ActionOrange" | "ActionOrangeOutline" | "ActionBgNone";
    iconLeft?: string;
    iconRight?: string;
    iconDropdown?: string;
    onClick?: (e) => void;
    className?: string;
    type?: 'submit' | 'reset' | 'button';
    label?: string;
    disabled?: boolean;
    children?: React.ReactNode;
    haveLoading?: boolean;
    size?: 'xxs' | 'xs' | "small" | "medium",
    menus?: MenuProps['items'];
    onSelectItem?: (value: any) => void;
    rightAction?: React.ReactNode;
    renderLeft?: React.ReactNode;
    selectedKeys?: any;
}

export const ButtonAdd = observer((props: IProps) => {
    const [isLoading, setLoading] = useState<boolean>(false);
    const [haveLoading] = useState<boolean>(props.haveLoading !== undefined ? props.haveLoading : true)
    let template = props.template || "ActionBase";
    let size = props.size || 'medium';
    let baseClassName = "";
    let baseColor = "";
    if (template) {
        baseClassName = ButtonTemplates[template].baseClassName;
        baseColor = ButtonTemplates[template].baseColor;
    }

    let sizeButton = ' h-12 ';
    if (size === "xxs") {
        sizeButton = ' h-7';
    }
    if (size === "xs") {
        sizeButton = ' h-8';
    }
    if (size === "small") {
        sizeButton = ' h-9';
    }
    if (size === "medium") {
        sizeButton = ' h-11';
    }

    // if ((props.iconLeft || props.iconRight) && size === "medium" && props.label) {
    //     sizeButton = " h-11"
    // }

    let mainClass = classNames(
        ' group flex flex-row items-center rounded space-x-2 border-1 ' + props.className,
    )
    if (!props.disabled)
        mainClass += ` ${baseClassName}`;
    if (props.disabled) {
        mainClass += ` border border-gray-100 bg-white text-gray-400 `;
    }

    const onClick = async (e) => {
        if (props.onClick) {
            try {
                if (haveLoading) {
                    setLoading(true);
                    setTimeout(() => {
                        setLoading(false);
                    }, 15000)
                }

                await props.onClick(e);
                if (haveLoading) {
                    setLoading(false);
                }

            } catch (e) {
                if (haveLoading) setLoading(false);
            }
        }
    }

    return (
        <button type="submit" disabled={props.disabled}
            onClick={(e: React.MouseEvent<HTMLElement>) => {
                onClick && onClick(e);
            }}
            className={mainClass + " pl-3 group2 h-8 flex-none"}

        >
            {props.renderLeft && props.renderLeft}
            {props.iconLeft &&
                <IconBase icon={props.iconLeft} size={"16px"}
                    color="currentColor"
                />
            }
            {props.children ? props.children : props.label ? <span className="text-md font-medium">{props.label}</span> : null}
            {props.iconRight && <IconBase icon={props.iconRight} size={"16px"}
                color="currentColor"
            />
            }
            {props.rightAction ?
                props.rightAction
                :
                <Dropdown
                    placement='bottomRight'
                    menu={{
                        style: { minWidth: 136, borderRadius: 4, padding: 0, paddingTop: 4, paddingBottom: 4 },
                        items: props.menus || [],
                        selectedKeys: [props.selectedKeys],
                        onClick: ({ key, domEvent }) => {
                            props.onSelectItem && props.onSelectItem(key)
                            domEvent.stopPropagation();
                        }
                    }} trigger={['click']} >
                    <button
                        className={classNames('border-l border-blue-600 group2-hover:border-white p-0 h-8 w-8',
                            { 'border-gray-200': props.template == "ActionBase" },
                        )}
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                        }}>
                        <IconBase icon={props.iconDropdown ? props.iconDropdown : 'arrowdown'} color={"currentColor"} />
                    </button>
                </Dropdown>
            }
        </button>
    )
})

