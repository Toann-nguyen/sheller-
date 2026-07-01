import { Dropdown } from 'antd';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckboxCustome } from 'src/based/components/custom/checkbox-custome';
import { ButtonBase, ButtonIcon } from 'web-components';


interface IProps {
    isDisplay: Number[];
    setDisplay: (value: Number[]) => void;
}
export const DropdownSettingProcessingWarehouse = ({ isDisplay, setDisplay }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    const [isOpenDropdown, setOpenDropdown] = useState(false);
    const [checked, setChecked] = useState<Number[]>(isDisplay);

    useMemo(() => {
        setChecked(isDisplay);
    }, [isDisplay])
    const listCheckbox = [
        {
            id: 1,
            label: t('available')
        },
        {
            id: 2,
            label: t('ready')
        },
        {
            id: 3,
            label: t('waiting')
        },
        {
            id: 4,
            label: t('coming_soon')
        },
    ]

    const handleApply = () => {
        setDisplay(checked);
        setOpenDropdown(!isOpenDropdown);
    }


    const menu = (
        <div className="w-[380px] h-[160px] bg-white shadow-[0px_4px_16px_0px_#00000026] rounded-[4px] text-lmd text-gray-700">
            <div className="h-[108px] border-b border-gray-100">
                <div className="h-10 font-medium flex items-center px-3">
                    {t('display')}:
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    {listCheckbox?.map((item, index) => (
                        <CheckboxCustome
                            item={item}
                            checked={checked}
                            setChecked={setChecked}
                        />
                    ))}
                </div>
            </div>
            <div className="h-[52px] px-3 flex items-center justify-end gap-2">
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={() => setOpenDropdown(!isOpenDropdown)}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('apply') || ''}
                    iconLeft="complete"
                    onClick={() => { handleApply() }}
                />
            </div>
        </div>
    );

    return (
        <Dropdown
            open={isOpenDropdown}
            trigger={["click"]}
            placement='bottomRight'
            dropdownRender={()=>menu}>
            <ButtonIcon
                icon="settings-outline"
                size={"xxs"}
                color="currentColor"
                className="hover:text-blue-400 h-7 w-7 flex-none"
                onClick={() => setOpenDropdown(!isOpenDropdown)}
            />
        </Dropdown>
    );
};
