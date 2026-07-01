import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { ButtonBase } from "web-components";

interface IProps {
    onConfirm?: (e?: Event) => void;
    onCancel?: () => void
    label?: string
}

export const ModalSimpleConfirm = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("common");

    return (
        <div className='w-full h-full flex flex-col'>
            <div className="flex flex-col items-center justify-center w-full h-[100px]">
                <span className="text-md">
                    {props.label}
                </span>
            </div>
            <div className="flex flex-row items-center justify-center space-x-3 py-3 border-t-[1px]">
                <ButtonBase
                    className="w-[141px] flex flex-none justify-center"
                    template='ActionBlue'
                    size='medium'
                    label={t('confirm') || ''}
                    onClick={(e) => props.onConfirm && props.onConfirm(e)}
                />
                <ButtonBase
                    className="w-[141px] flex flex-none justify-center"
                    template='ActionOrangeOutline'
                    size='medium'
                    label={t('cancel') || ''}
                    onClick={() => props.onCancel && props.onCancel()}
                />
            </div>
        </div>
    );
})