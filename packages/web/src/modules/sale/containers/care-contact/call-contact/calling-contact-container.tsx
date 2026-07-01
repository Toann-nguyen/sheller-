import { Modal } from "antd";
import { LeadLevelStatus } from "core-model";
import { useActionCall, useCallDataHook, useCareCallContactContext, useContactDetailContext, useStateCall } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LevelContactCall } from "src/modules/sale/components/detail-contact/level-contact-call";
import { ButtonAdd, IconBase, Toast } from "web-components";
const { confirm } = Modal;

export const CallingContactContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });
    const [tDetail] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { setStep, data } = useCareCallContactContext();
    const { onUpdateLevelContactV2 } = useContactDetailContext();
    const { hangup } = useActionCall();
    const { timer, } = useStateCall();
    const { toPhone, } = useCallDataHook();
    const streamRef = useRef<MediaStream>()
    const sourceConext = useRef<MediaStream>()

    const onEndCall = useCallback(() => {
        hangup();
        setStep(3);
        streamRef.current?.getTracks().forEach(track => {
            track.stop()
            track.enabled = false
        })
    }, [])

    const startRecord = async () => {
        streamRef.current = await navigator.mediaDevices.getUserMedia({
            audio: true,
            video: false
        });
        let audioContext = new AudioContext();
        let analyzer = audioContext.createAnalyser();
        analyzer.fftSize = 256;
        analyzer.smoothingTimeConstant = 0.7;

        const sourceConext = audioContext.createMediaStreamSource(streamRef.current);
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
        gradient.addColorStop(1, '#fff');
        gradient.addColorStop(0.5, '#fff');
        gradient.addColorStop(0, '#fff');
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
        return () => {
            console.log('streamRef', streamRef.current)
            if (streamRef.current) {
                streamRef.current?.getTracks().forEach(track => {
                    track.stop()
                    track.enabled = false
                })
                const audioContext = new AudioContext()
                audioContext.close();
                const microphone = audioContext.createMediaStreamSource(streamRef.current)
                microphone.disconnect();
            }

            console.log('streamRef', streamRef.current)
        }
    }, [streamRef.current])

    const onUpdateLevel = async (item) => {
        confirm({
            title: tDetail("title_confirm_change_level"),
            content: tDetail('confirm_change_level'),
            onOk() {
                onActionUpdateLevel(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onActionUpdateLevel = async (item: LeadLevelStatus) => {
        try {
            let res = await onUpdateLevelContactV2(item.id!)
            if (res.status) {
                Toast(res.message || "", 'success')
            } else {
                Toast(res.message || "", 'error')
            }
        } catch (error) {
            console.warn(error)
        }
    }

    return (
        <div className="w-full h-full p-3">
            <div className="w-full">
                <span className="font-medium text-black">{t('purpose')}:</span>

                <div className="w-full">
                    <span className="font-normal">{data?.purpose}</span>
                </div>
            </div>
            <div className="w-full">
                <div className="w-full mt-3">
                    <div className="w-ful mb-1">
                        <span className="font-medium text-black">{t('note_description')}:</span>
                    </div>
                    <textarea className="w-full h-[100px] px-3 py-2 placeholder:text-gray-500 focus:outline-none focus:border rounded focus:border-blue-600"
                        style={{ resize: 'none' }}
                        placeholder={t('note_description_placeholder') || ""}
                        value={data?.care_data?.content_in_call}
                        onChange={(e) => { data!.care_data!.content_in_call = e.target.value }}
                    ></textarea>
                </div>
            </div>
            <LevelContactCall title={t('contact_status') || ''}
                onUpdateLevel={(item) => {
                    data!.care_data!.lead_level_id = item.id
                    onUpdateLevel(item)
                }}
                activeLevelId={data!.care_data!.lead_level_id}
            />
            <div className="w-full px-3 py-2.5 mt-3 grid justify-items-end border-t border-gray-300">

                <ButtonAdd
                    renderLeft={<div className="ml-2 mb-2">
                        <canvas id="canvas" width="60" height="19"></canvas>
                    </div>}
                    // iconLeft={"wavesound-outline"}
                    iconDropdown={timer ? "end-call" : undefined}
                    label={timer ? `${toPhone} - ${timer}` : `${toPhone}`}
                    template='ActionBlue'
                    onClick={onEndCall}
                    rightAction={<button
                        className='border-l border-blue-600 group2-hover:border-white p-0 h-8 w-8'
                        onClick={(e) => {
                        }}>
                        <IconBase icon={"end-call"} color={"currentColor"} size={"16px"} />
                    </button>
                    }
                />
            </div>
        </div>
    );
})