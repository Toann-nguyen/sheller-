import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageRightContent } from "../components/images-right";
import { SelectTypeStep1 } from "../containers/select-type-step1";

export const SelectTypeContainer = () => {
    return (
        <TypeBusessRegister />)
}

const TypeBusessRegister = observer(() => {
    const [t,] = useTranslation("login");

    return (
        <div className="w-full flex justify-center flex-row ">
            <div className="flex flex-col items-center w-full max-md:px-4">
                <SelectTypeStep1 />
            </div>
            <ImageRightContent />
        </div >
    );
});
