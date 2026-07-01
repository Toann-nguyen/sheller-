import { CallActionState, CallStatus } from "core-modules";
import { cacheService } from "core-service";
import { useEffect } from "react";
import { useAudio } from "./audio-action";

const useActionHookCall = (actionState: CallActionState | undefined, setPhoneActive, setAudioElement): [] => {
    const [playing, toggle] = useAudio("/audio/audio_connecting.mp3");
    const [playing2, toggleBusy] = useAudio("/audio/ringtone_busy.mp3");

    useEffect(() => {
        if (cacheService.phone_default) {
            setPhoneActive(cacheService.phone_default)
            setAudioElement(document.getElementById('remoteAudio') as HTMLAudioElement)
        }
    }, [cacheService.phone_default])

    useEffect(() => {
        let audio = document.getElementById('remoteAudio') as HTMLAudioElement;
        if (actionState?.statusCall === CallStatus.INITIAL || actionState?.statusCall === CallStatus.CREATED) {
            toggle(true)
            audio?.pause();
        }
        else if (actionState?.statusCall === CallStatus.RINGRING) {
            toggle(false)
            if (audio && audio?.play)
                audio?.play();
        } else {
            toggle(false)
            if (audio && audio?.play)
                audio?.play();
        }
        if (actionState?.statusCall === CallStatus.REJECTING) {
            toggleBusy(true)
            setTimeout(() => {
                toggleBusy(false)
            }, 5000)
        }
    }, [actionState?.statusCall])

    return [];
};

export { useActionHookCall };
