import { useSendEmailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { InputCKediter } from 'web-components';

export const HtmlTextTemplateEmail = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'template_email' });
    const { dataEmail } = useSendEmailContext();

    return (
        <div className=' w-full flex flex-col '>
            <div className=' p-3  flex flex-row text-llg items-center'>
                <span className='font-medium whitespace-nowrap'>{t("title")}:</span>
                <input
                    type='text'
                    value={dataEmail?.selected_preview && dataEmail?.selected_preview?.name}
                    onChange={(e) => { dataEmail!.selected_preview!.name = e.target.value }}
                    placeholder={t("enter_title")!}
                    className=' focus:outline-none w-full border-b focus:border-gray-400 ml-2' />
            </div>
            <div className=' w-full h-[200px]'>
                <InputCKediter onChange={(e) => { dataEmail!.selected_preview!.template_text = e }} value={dataEmail?.selected_preview && dataEmail?.selected_preview?.template_text} />
            </div>

        </div>
    )
})
