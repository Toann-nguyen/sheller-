import { observer } from 'mobx-react';
import { Route, Routes } from "react-router-dom";
import { AppRoutes } from './app/route';
import { CameraRoutes } from './camera/route';
import { MicrophoneRoutes } from './microphone/route';

interface IProps {
    // path: string;
}

export const SystemSettingsRoute = observer(({ }: IProps) => {
    return (
        <Routes>
            <Route path='app/*' element={
                <AppRoutes />
            } />
            <Route path='camera/*' element={
                <CameraRoutes />
            } />
            <Route path='microphone/*' element={
                <MicrophoneRoutes />
            } />
        </Routes>
    );
})