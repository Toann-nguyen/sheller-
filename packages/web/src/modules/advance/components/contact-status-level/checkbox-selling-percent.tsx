import { mdiCheckboxBlankCircleOutline, mdiCheckboxMarkedCircle, mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Dropdown } from 'antd';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
interface IProps {
    label?: string;
    className?: string;
    checked?: boolean;
    onChange?: (value, e?: Event) => void;
    primary?: boolean;
    disabled?: boolean;
    size?: "xs" | "medium";
    percentage?: string
    // shadow☺
}
export const CheckBoxSellingPercent = observer((props: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const [activeKey, setActiveKey] = useState(-1)
    const [inputPecent, setInputPercent] = useState("")

    let sizeClass = "w-10 h-10";
    let iconSize = "20px";
    if (props.size === "xs") {
        sizeClass = "w-7 h-7";
        iconSize = "14px";
    }

    const dataPecentage = [
        {
            key: 0,
            title: t("not_require")
        },
        {
            key: 1,
            title: "10%"
        },
        {
            key: 2,
            title: "20%"
        },
        {
            key: 3,
            title: "30%"
        },
        {
            key: 4,
            title: "40%"
        },
        {
            key: 5,
            title: "50%"
        },
        {
            key: 6,
            title: "60%"
        },
        {
            key: 7,
            title: "70%"
        },
        {
            key: 8,
            title: "80%"
        },
        {
            key: 9,
            title: "90%"
        },
        {
            key: 10,
            title: "100%"
        },
        {
            key: 11,
            title: "customer"
        }
    ]


    const onChangeItem = (value, e?: any) => {
        let data = {
            percent: "",
            action: false
        }
        setActiveDropdonw(!isActiveDropdonw)
        if (activeKey == 0 || (activeKey == 11 && inputPecent == "")) {
            data.percent = ""
            data.action = false
            props.onChange && props.onChange(data, e);
        }
        if (activeKey != 0 && activeKey != 11) {
            data.percent = dataPecentage.find(el => el.key == activeKey)?.title.replace(/%/g, '')!
            data.action = true
            props.onChange && props.onChange(data, e);
        }
        if (activeKey == 11 && inputPecent != "") {
            data.percent = `${inputPecent}`
            data.action = false
            props.onChange && props.onChange(data, e);
        }

    };

    const renderDropdown = () => {
        return (
            <div
                // onClick={(e) => e.stopPropagation()}
                className='w-[240px] h-[212px] bg-white overflow-y-auto z-99999 shadow-lg'>
                <div>
                    {dataPecentage.map((item, index) => (
                        <button
                            onClick={(e) => setActiveKey(item.key)}
                            className={'flex-none  flex flex-row text-md items-center space-x-1'}
                        >
                            <div className={'flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full ' + sizeClass}>
                                {item.key == activeKey ? (
                                    <Icon path={mdiRadioboxMarked}
                                        size={iconSize} color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                                    />
                                ) : (
                                    <Icon path={mdiRadioboxBlank}
                                        size={iconSize} color={Colors.gray[800]}
                                    />
                                )}
                            </div>
                            {item.key == 11 &&
                                <div className='space-x-1'>
                                    <input
                                        className='border-b border-blue-400 w-10 outline-none'
                                        type='number'
                                        value={inputPecent}
                                        onChange={(e) => setInputPercent(e.target.value)}
                                    />
                                    <span>%</span>
                                </div>
                            }
                            {item.key != 11 && <span className='text-md text-gray-900'>{item.title}</span>}
                        </button>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <div className='w-full'
            onClick={(e) => e.stopPropagation()}
        >
            <Dropdown
                disabled={props.disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value);
                    onChangeItem(value)
                }}
            >
                {
                    props.percentage ?
                        <div>
                            <span className='text-lmd text-blue-600'>{props.percentage}%</span>
                        </div>
                        :
                        <button
                            disabled={props.disabled}
                            onClick={(e) => onChangeItem(!props.checked, e)}
                            className={' flex-none  flex flex-row text-md items-center space-x-1 ' + props.className}
                        >
                            <div className={'flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full ' + sizeClass}>
                                {!props.checked ?
                                    <Icon path={mdiCheckboxBlankCircleOutline}
                                        size={iconSize} color={Colors.gray[800]}
                                    />
                                    :
                                    <Icon path={mdiCheckboxMarkedCircle}
                                        size={iconSize} color={props.primary ? Colors.blue[600] : Colors.gray[800]}
                                    />
                                }
                            </div>
                            {props.label && <span className='text-md text-gray-900'>{props.label}</span>}
                        </button>
                }
            </Dropdown>
        </div>
    );
});
