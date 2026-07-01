import { CreateMeetupRestaurantProvider, MeetupRestaurantContext, MeetupRestaurantContextType, useCreateMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";
import { InfoMeetupRestaurant } from "./info-create-meetup";
import { UploadImages } from "./upload-image";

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
    const { onSubmitData, data, onResetData } = useCreateMeetupRestaurantContext();
    const infoStep = [
        { id: 1, title: t("info_basic") },
        { id: 2, title: t("style") },
        { id: 3, title: t("conformity") },
        { id: 4, title: t("option") },
        { id: 5, title: t("show_info") },
    ]
    const onButtonSubmit = async () => {
        let res = await onSubmitData!();
        if (res.Status) {
            Toast(res.Message, "success");
            onClose()
            onRefresh()
            setCreate(false);
        } else {
            Toast(res.Message, "error")
        }
    }

    const onClose = () => {
        onResetData!()
        setCreate(false);
        setItemUpdate(undefined)
    }

    return <div className="  w-full  py-3  ">
        <UploadImages />
        <div className="px-4 flex flex-row w-full">
            <InfoMeetupRestaurant />
            <div className=" pt-10 w-1/3 flex flex-row justify-end">
                <div className=" w-[250px] self-start flex flex-col bg-gray-50">
                    {/* 
                    {infoStep.map((item, index) => <div className="" key={index}>
                        <button className="self-center items-center space-x-[9px] w-full flex flex-row  px-4 py-2 text-gray-500 font-medium hover:text-gray-900 hover:bg-gray-100">
                            <div className={classNames(" self-center justify-center border-blue-600 items-center flex  rounded-full border w-[16px]  h-[15px]")} >
                                <IconBase icon="done-outline" size={10} color={Colors.blue[600]} />
                            </div>
                            <div>{item.title}</div>
                        </button>
                    </div>)} */}
                </div>
            </div>
        </div>
        <div className=" flex flex-row justify-end gap-x-2 p-3 border-y ">
            <ButtonBase iconLeft="" label={t("cancle")!} size="xs" onClick={() => onClose()} />
            <ButtonBase template="ActionBlue" iconLeft="add-outline" label={!itemUpdate ? t("add_new")! : t("update")!} size="xs" onClick={onButtonSubmit} />
        </div>
    </div>
})
