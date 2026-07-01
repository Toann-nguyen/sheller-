import { useEffect, useState } from "react";

const useAudio = (url: string): [boolean, (value: boolean) => void] => {
    const [audio] = useState(new Audio(url));
    const [playing, setPlaying] = useState(false);

    const toggle = (play: boolean) => setPlaying(play);

    useEffect(() => {
        playing ? audio.play() : audio.pause();
        audio.currentTime = 0;
    },
        [playing]
    );

    useEffect(() => {
        audio.addEventListener('ended', () => setPlaying(false));
        return () => {
            audio.removeEventListener('ended', () => setPlaying(false));
        };
    }, []);

    return [playing, toggle];
};

export { useAudio };
