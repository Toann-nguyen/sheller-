import { observer } from "mobx-react";
import { ImageRightContent } from "../components/images-right";
import { CodeTaxStep2 } from "../containers/code-tax-step2";

export const SelectTaxContainer = () => {
    return (
        <Container />)
}

const Container = observer(() => {
    return (
        <div className="w-full flex justify-center flex-row ">
            <div className="flex flex-col items-center w-full max-md:px-4">
                <CodeTaxStep2 />
            </div>
            <ImageRightContent />
        </div >
    );
});
