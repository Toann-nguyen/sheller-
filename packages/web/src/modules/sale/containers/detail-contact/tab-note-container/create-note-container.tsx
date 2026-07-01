import { NoteContactContextType } from "core-modules";
import { observer } from "mobx-react";
import React, { useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { InputEditing, Toast } from "web-components";

interface IProps {
    context: any;
}
export const CreateNoteContainer = observer(({ context }: IProps) => {
    const [t] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { isCreate, dataCreate, onUpdateNote, isValidate, } = useContext(context) as NoteContactContextType;
    const [isFocus, setFocus] = React.useState(false);

    useEffect(() => {
        if (isCreate) {
            setFocus(true);
        }
    }, [isCreate])

    const handleSubmit = async () => {
        if (isValidate()) {
            let rs = await onUpdateNote();
            if (!rs?.status) {
                Toast(rs?.msg, 'error')
            }

        }
    }

    console.log('dataCreate', dataCreate)

    return (
        <div className='p-4 h-full flex flex-col gap-1 text-md'>
            <div className="flex gap-2 flex-none items-center">
                <span className='font-medium w-[60px] flex-none text-end h-[22px]'>{t('title_2')}:</span>
                <div className="flex flex-col gap-1 w-full">
                    <InputEditing
                        autoFocus={isFocus}
                        value={dataCreate?.title}
                        className='focus:border-b focus:border-blue-600 outline-none h-[22px] '
                        placeholder={t("enter_title")!}
                        onChange={(value) => dataCreate.title = value}
                        onBlur={() => { handleSubmit() }}
                    />
                    {dataCreate.errTitle && <span className="text-lxs text-red-300">{t('please_enter_a_title')}</span>}
                </div>
            </div>
            <div className="w-full h-[315px] flex flex-col gap-1">
                <span className='font-medium w-[60px] flex-none text-end'>{t('content')}:</span>
                <textarea
                    className='border border-gray-100 outline-none w-full flex-none h-full px-2 py-2'
                    value={dataCreate.content || ''}
                    onChange={e => dataCreate.content = e.target.value}
                    onBlur={() => handleSubmit()}
                />
            </div>
        </div>
    )
}
)