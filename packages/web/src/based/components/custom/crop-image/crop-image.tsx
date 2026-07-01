import { mdiMinus, mdiPlus } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Slider } from "antd";
import { useState } from "react";
import Cropper from 'react-easy-crop';
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { ButtonBase } from "web-components";
import getCroppedImg from "./common";
interface CropImageProps {
    imgSrc: string;
    onClose: () => void;
    onChange?: (base64: string, file?: File) => void;
}
export const CropImage = ({ imgSrc, onChange, onClose }: CropImageProps) => {
    const [tUI] = useTranslation('common', { keyPrefix: "image-crop" })
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1)
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [croppedImage, setCroppedImage] = useState(null)

    const onCropComplete = (croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }

    const close = () => {
        onClose()
    }

    const onSubmit = async () => {
        try {
            const croppedImage = await getCroppedImg(
                imgSrc,
                croppedAreaPixels,
                0
            )

            let base64: any = await blobUrlToBase64(croppedImage)
            let file: any = await blobUrlToFile(croppedImage, `${v4()}.png`)
            onChange && onChange(base64, file)
            close();

        } catch (e) {
            console.error(e)
        }
    }

    function blobUrlToBase64(blobUrl) {
        return new Promise((resolve, reject) => {
            // Create a new XMLHttpRequest object
            var xhr = new XMLHttpRequest();
            xhr.open('GET', blobUrl, true);
            xhr.responseType = 'blob';

            // Define a function to handle the response
            xhr.onload = function (event) {
                var blob = xhr.response;
                var reader = new FileReader();

                reader.onloadend = function () {
                    // Convert Blob to Base64
                    var base64String = reader.result;
                    resolve(base64String);
                };

                // Read the Blob as Data URL
                reader.readAsDataURL(blob);
            };

            // Handle errors
            xhr.onerror = reject;

            // Send the request
            xhr.send();
        });
    }

    function blobUrlToFile(blobUrl, fileName) {
        return new Promise((resolve, reject) => {
            // Create a new XMLHttpRequest object
            var xhr = new XMLHttpRequest();
            xhr.open('GET', blobUrl, true);
            xhr.responseType = 'blob';

            // Define a function to handle the response
            xhr.onload = function (event) {
                var blob = xhr.response;
                // Create a new File object
                var file = new File([blob], fileName, { type: blob.type });
                resolve(file);
            };

            // Handle errors
            xhr.onerror = reject;

            // Send the request
            xhr.send();
        });
    }

    return (
        <div className="w-[600px] h-[600px] bg-white flex flex-col">
            <div className="absolute top-0 right-0 left-0 bottom-40">
                <Cropper
                    image={imgSrc}
                    crop={crop}
                    zoom={zoom}
                    aspect={1 / 1}
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                />
            </div>
            <div className="absolute bottom-0 left-0 right-0">
                <div className="px-6 flex flex-row w-full space-x-2 items-center text-baseGray-100">
                    <button disabled={Number(zoom) <= 1} className="-mt-1" onClick={() => {
                        if (zoom - 0.1 <= 1) setZoom(Number(1))
                        else
                            setZoom(Number(zoom - 0.1))
                    }}>
                        <Icon path={mdiMinus} size={"24px"} />
                    </button>
                    <div className="w-full">
                        <Slider
                            value={zoom}
                            defaultValue={1}
                            tooltipVisible={false}
                            step={0.01}
                            min={1}
                            max={5}
                            onChange={(value) => {
                                setZoom(Number(value))
                            }} />
                    </div>
                    <button disabled={zoom >= 5} className="-mt-1" onClick={() => {
                        if (zoom + 0.1 >= 5) setZoom(Number(5))
                        else setZoom(Number(zoom + 0.1))
                    }}>
                        <Icon path={mdiPlus} size={"24px"} />
                    </button>
                </div>
                <div className="flex flex-row p-4 border-t-[1px] justify-end space-x-4">
                    <ButtonBase label={tUI("close")!} onClick={onClose} template='ActionBase' />
                    <ButtonBase label={tUI("confirm")!} template="ActionBlue" onClick={onSubmit} />
                </div>
            </div>
        </div>
    )
} 