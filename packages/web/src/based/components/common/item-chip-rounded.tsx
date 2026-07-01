import { mdiCheck, mdiClose } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Tooltip } from 'antd';
import classNames from 'classnames';
import { ImageView } from '../custom';
interface IProps {
    label: string;
    className?: string;
    checked?: boolean;
    onChange?: () => void;
    onRemoveChip?: (e) => void;
    disabled?: boolean;
    round?: boolean;
    showIcon?: boolean;
    showRighIcon?: boolean;
    showImage?: boolean;
    imageId?: number
    textClassName?: string;
    showTooltip?: boolean;
    tooltipLabel?: string;
}
export const ItemChipRounded = (props: IProps) => {
    let mainClass = ' text-lmd group-hover:text-blue-600';

    return (
        <button
            disabled={props.disabled}
            onClick={(e) => {
                props.onChange && props.onChange()
                e.stopPropagation();
            }}
            className={classNames(`flex flex-row h-[28px] rounded-[20px] border items-center px-2.5 space-x-1`
                + " " + props.className, { 'bg-blue-50 border-blue-200': props.checked }, { '': !props.checked },
                { 'group hover:border hover:bg-blue-50 hover:border-blue-200 ': !props.disabled },
                // { "rounded-3xl px-[10px]": props.round }
            )}>
            {props.showIcon &&
                <span>
                    {!props.checked ?
                        null
                        :
                        <Icon path={mdiCheck} size={"16px"}
                            className={classNames(mainClass, { "text-blue-600": props.checked && !props.disabled },
                                { "text-gray-800": !props.checked && !props.disabled },
                                { "text-gray-300": props.disabled },
                            )}
                        />
                    }
                </span>
            }
            {props.showImage &&
                <span>
                    <ImageView
                        id={props.imageId}
                        className={
                            classNames('w-4 object-cover  ', { 'filter grayscale': !props.checked },
                            )
                        }
                    />
                </span>
            }
            <span className={classNames('line-clamp-1 flex-none' + mainClass + props.textClassName, { "text-blue-600": props.checked && !props.disabled },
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
            {props.showRighIcon &&
                <span
                    onClick={(e) => {
                        props.onRemoveChip && props.onRemoveChip(e)
                    }
                    }
                >
                    <Icon path={mdiClose} size={"16px"}
                        className={classNames(mainClass, { "text-blue-600": props.checked && !props.disabled },
                            { "text-gray-800": !props.checked && !props.disabled },
                            { "text-gray-300": props.disabled },
                        )}
                    />
                </span>
            }
        </button>
    )
}

