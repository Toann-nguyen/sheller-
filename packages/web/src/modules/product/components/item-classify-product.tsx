import classNames from "classnames";
import { IProductClassify, ItemProductClassify } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, InputEditing } from "web-components";

interface IProps {
    itChild: ItemProductClassify;
    index: number;
    itParent: IProductClassify;
    changeObjectGroup?: () => void;
    hideRemove: boolean;
    onRemove: () => void;
    disabled?: boolean;
    openButtonUpdate?: () => void;
}

export const ItemClassifyProduct = observer(({ itChild, index, itParent, changeObjectGroup, onRemove, hideRemove, disabled, openButtonUpdate }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });

    const onChange = (value) => {
        itChild.value = value;
        let itNextIndex = itParent?.classifies && itParent?.classifies[index + 1];

        if (!itNextIndex && value) {
            itParent.classifies = [...itParent?.classifies!, new ItemProductClassify()]
        }

        changeObjectGroup && changeObjectGroup();
        openButtonUpdate && openButtonUpdate();
    }

    return (
        <div className="w-full flex flex-row items-center space-x-1 mb-1 flex-none">
            <div className={classNames("w-[355px] border-b",
                { " border-red-300": itChild?.error_value },
                { " border-gray-300": !itChild?.error_value }
            )}>
                <InputEditing placeholder={t('classify_placeholder2') || ''}
                    className='placeholder:text-md placeholder:text-gray-500'
                    onChange={(value) => onChange(value)}
                    value={itChild.value}
                    disabled={disabled}
                />
            </div>
            {!hideRemove && (itParent && itParent?.classifies?.length! > 1) &&
                <>
                    <button className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-green-400 hover:bg-green-50 rounded-full">
                        <IconBase icon='fourarrows-outline' size={16} color={'currentColor'} />
                    </button>
                    <button className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full" onClick={() => onRemove()}>
                        <IconBase icon='delete-outline' size={16} color={'currentColor'} />
                    </button>
                </>
            }
        </div>
    );
})