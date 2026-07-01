import { mdiMicrophone, mdiMicrophoneOff } from '@mdi/js';
import { Icon } from "@mdi/react";
import { useActionCall, useStateCall } from 'core-modules';
import { useEffect } from "react";
import { useTranslation } from 'react-i18next';

interface MicStatusProps {
    micId: string,
}

export const MicPreview = ({ micId }: MicStatusProps) => {
    const [t, i18n, ready] = useTranslation('call');
    const { status, isMute, timer, toPhone } = useStateCall();
    const { listenerActiveTab, onToggleMicrophone } = useActionCall();
    let audioInterverChecker: any;
    const stopMicMedia = async () => {
        clearInterval(audioInterverChecker)
    }
    const startRecord = async () => {
        let stream: MediaStream = await navigator.mediaDevices.getUserMedia({
            audio: true,
            video: false
        });
        let audioContext = new AudioContext();
        let analyzer = audioContext.createAnalyser();
        analyzer.fftSize = 256;
        analyzer.smoothingTimeConstant = 0.7;

        const sourceConext = audioContext.createMediaStreamSource(stream);
        sourceConext.connect(analyzer);
        drawSpectrum(analyzer)
    }
    const drawSpectrum = (analyser) => {
        var canvas = document.getElementById('canvas') as HTMLCanvasElement
        let cwidth = canvas?.offsetWidth
        let cheight = canvas?.offsetHeight
        if (!cheight || !cwidth) return
        let meterWidth = 1
        let gap = 0.5
        let meterNum = cwidth / (meterWidth + gap)

        let ctx = canvas.getContext('2d')
        let gradient = ctx?.createLinearGradient(0, 0, 0, cheight);
        if (!gradient || !ctx) return
        gradient.addColorStop(1, '#a467af');
        gradient.addColorStop(0.5, '#ff0');
        gradient.addColorStop(0, '#f00');
        ctx.fillStyle = gradient;
        var drawMeter = function () {
            var array = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(array);
            if (!meterNum || !ctx) return
            var step = Math.round(array.length / meterNum);
            ctx.clearRect(0, 0, cwidth, cheight);
            for (var i = 0; i < meterNum; i++) {
                var value = array[i * step] / 15;
                ctx.fillRect(i * (meterWidth + gap), cheight - value, meterWidth, cheight);
            }
            requestAnimationFrame(drawMeter);
        }
        requestAnimationFrame(drawMeter);
    }
    useEffect(() => {
        startRecord()
    }, [micId])
    return <button onClick={() => { onToggleMicrophone() }} className="flex flex-row items-center h-5">
        <Icon path={!isMute ? mdiMicrophone : mdiMicrophoneOff} size={'16px'} />
        <span>{!isMute ? t("good") : t("off")}</span>
        <div className="ml-2 mb-2 border-b-[1px] border-baseGray-40">
            <canvas id="canvas" width="60" height="19"></canvas>
        </div>
    </button>
}