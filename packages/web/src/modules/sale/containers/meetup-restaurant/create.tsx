import { CreateMeetupRestaurantProvider, MeetupRestaurantContext, MeetupRestaurantContextType, useCreateMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";
import { AddressMeetupRestaurant } from "./address-meetup-restaurant";
import { CreateImagesRestaurant } from "./create-images";
import { InfoMeetupRestaurant } from "./info-meetup-restaurant";

interface IProps {
    context: any
}

export const CreateMeetupRestaurant = observer(({ context }: IProps) => {
    return <CreateMeetupRestaurantProvider>
        <CreateData />
    </CreateMeetupRestaurantProvider>
});

const CreateData = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, } = useContext(MeetupRestaurantContext) as MeetupRestaurantContextType;
    const { onSubmitData, data } = useCreateMeetupRestaurantContext();
    const onButtonSubmit = async () => {
        let res = await onSubmitData!();
        if (res.Status) {
            Toast(res.Message, "success");
            onRefresh()
            setCreate(false);
        } else {
            Toast(res.Message, "error")
        }
    }

    return <div className=" flex flex-col ">
        <span className=" p-4 border-b font-medium text-llg">{t("header")}</span>
        <div className=" flex flex-row w-full p-3 space-x-4">
            <InfoMeetupRestaurant />
            <div className=" w-1/2  ">
                <CreateImagesRestaurant />
                <AddressMeetupRestaurant />
            </div>
        </div>
        <div className=" flex flex-row justify-end gap-x-2 p-3 border-y ">
            <ButtonBase iconLeft="" label={t("cancle")!} size="xs" onClick={() => setCreate(false)} />
            <ButtonBase template="ActionBlue" iconLeft="add-outline" label={!itemUpdate ? t("add_new")! : t("update")!} size="xs" onClick={onButtonSubmit} />
        </div>
    </div>
});

