import { TemplateEmailContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';
interface IProps {
    context: any;
}
export const HeaderTemplateEmail = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('template-email');
    const { setCreate, itemUpdate } = useContext(
        context
    ) as TemplateEmailContextType;

    return (
        <div className=' border-b p-4 flex flex-row items-center justify-between'>
            <span className=' font-medium text-llg'> {t("header")} </span>
            <ButtonBase iconLeft='add-outline' onClick={() => setCreate(true)} label={t("add_new")!} template='ActionBlue' size='xs' />
        </div>
    )
})
