import { mdiCheck, mdiPlus } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Tooltip } from 'antd';
import classNames from 'classnames';
interface IProps {
    label: string;
    className?: string;
    checked?: boolean;
    onChange?: () => void;
    disabled?: boolean;
    round?: boolean;
    showIcon?: boolean;
    textClassName?: string;
    showTooltip?: boolean;
    tooltipLabel?: string;
}
export const ItemChip3 = (props: IProps) => {
    let mainClass = ' text-lmd group-hover:text-blue-600 ';

    return (
        <button
            disabled={props.disabled}
            onClick={(e) => {
                props.onChange && props.onChange()
                e.stopPropagation();
            }}
            className={classNames(`flex flex-row h-6 rounded-full border items-center px-2 space-x-[1px]`
                + props.className, { 'bg-blue-50': props.checked }, { 'bg-gray-100': !props.checked },
                { 'group hover:border hover:border-blue-200 ': !props.disabled },
                { "rounded-3xl px-[10px]": props.round }
            )}>
            <span className={classNames('line-clamp-1 ' + mainClass + props.textClassName, { "text-blue-600": props.checked && !props.disabled },
                { "text-gray-800": !props.checked && !props.disabled },
                { "text-gray-300": props.disabled },
            )}>
                {props.showTooltip ?
                    <Tooltip title={props.tooltipLabel || props.label}
                        overlayClassName="text-xs"
                    >
                        {props.label}
                    </Tooltip>
                    :
                    props.label
                }
            </span>
            {props.showIcon &&
                <>
                    {!props.checked ?
                        <Icon path={mdiPlus} size={"12px"}
                            className={classNames(mainClass, { "text-blue-600": props.checked && !props.disabled },
                                { "text-gray-800": !props.checked && !props.disabled },
                                { "text-gray-300": props.disabled },
                            )}
                        />
                        :
                        <Icon path={mdiCheck} size={"12px"}
                            className={classNames(mainClass, { "text-blue-600": props.checked && !props.disabled },
                                { "text-gray-800": !props.checked && !props.disabled },
                                { "text-gray-300": props.disabled },
                            )}
                        />
                    }
                </>
            }
        </button>
    )
}

