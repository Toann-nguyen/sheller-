import { MeetupRestaurantContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase } from 'web-components';
interface IProps {
    context: any;
}

export const MeetupRestaurantHeaderContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const { isCreate, setCreate } = useContext(props.context) as MeetupRestaurantContextType;

    return (
        <div className=' w-full justify-between flex flex-row py-2 px-3 border-b items-center'>
            <span className=' font-medium text-llg'> {t("header")} </span>
            <ButtonBase label={t("add_new")!} onClick={() => setCreate(true)} template='ActionBlue' size='xs' iconLeft='add-outline' />
        </div>
    );
})
