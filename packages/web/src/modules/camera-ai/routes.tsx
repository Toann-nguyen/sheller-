import { observer } from "mobx-react";
import { Route, Routes } from "react-router-dom";
import { CameraAIScreen } from './screens/camera-ai';
interface IProps {
    // path: string;
}

export const CameraAIRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path="tracking" element={<CameraAIScreen />} />
        </Routes>
    );
});