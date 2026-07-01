import { observer } from "mobx-react";
import { ImageRightContent } from "../components/images-right";
import { ChooseTagsStep3 } from "../containers/choose-tags-step3";

export const SelectTagsContainer = () => {
    return (<Container />)
}

const Container = observer(() => {

    return (
        <div className="w-full flex justify-center flex-row ">
            <div className="flex flex-col items-center w-full max-md:px-4">
                <ChooseTagsStep3 />
            </div>
            <ImageRightContent />
        </div >
    );
});
