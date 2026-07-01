import classNames from "classnames";
import { useCreateSwitchboardContext } from "core-modules";
import { IAccountInSwitchboard } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { InputPasswordEditing } from "src/based/components/common/input-password-editing";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "web-components";
import { SelectCreatorOrderWarehouseContainer } from "web-container";

interface IProps {
    item: IAccountInSwitchboard;
    index: number;
    itParent: IAccountInSwitchboard;
    changeObjectGroup?: () => void;
    hideRemove: boolean;
    onRemove: () => void;
    disabled?: boolean;
}

export const ItemFieldAccount = observer(({ item, index, itParent, changeObjectGroup, onRemove, hideRemove, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('switchboard');
    const { data } = useCreateSwitchboardContext();
    const onChange = (value) => {
        item.username = value;
        let itNextIndex = data.accounts && data.accounts[index + 1];
        if (!itNextIndex && value) {
            data.accounts = [...data.accounts!, new IAccountInSwitchboard()]
        }

        changeObjectGroup && changeObjectGroup();
    }

    return (
        <div className="w-full flex flex-row items-center flex-none">
            <div className={classNames("w-full border-b",
            )}>
                <div className="w-full flex">
                    <div className="w-1/4 px-3 py-1 border-x ">
                        <InputEditing
                            className='placeholder:text-md placeholder:text-gray-500'
                            onChange={(value) => onChange(value)}
                            value={item.username}
                            disabled={disabled}
                        />  </div>
                    <div className="w-1/4 px-3 py-1 flex justify-between items-center">
                        <InputPasswordEditing
                            className='placeholder:text-md placeholder:text-gray-500'
                            // onChange={(value) => onChange(value)}
                            value={item.password}
                        />
                    </div>
                    <div className="w-1/6 px-3 py-1 border-l ">
                        <InputEditing
                            className='placeholder:text-md placeholder:text-gray-500'
                            // onChange={(value) => onChange(value)}
                            value={item.branch_number}
                            disabled={disabled}
                        />
                    </div>
                    <div className="w-1/6 px-3 py-1 border-l flex justify-center items-center">
                        <IconBase icon='switchon' size={'20px'} color={Colors.blue[600]} />
                    </div>
                    <div className="w-1/4 px-3 py-1  border-x flex">
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            placeholder={t('enter_search_staff') || ''}
                            onSelect={(v) => {
                                // onChange(v)
                            }}
                        />
                        {!hideRemove && (itParent && data.accounts?.length! > 1) ?
                            (<div className="w-3">
                                <button onClick={() => onRemove()}>
                                    <IconBase icon='delete-outline' size={16} color={Colors.gray[400]} />
                                </button>
                            </div>) : <div className="w-3" />
                        }
                    </div>
                </div>
            </div>

        </div>
    );
})