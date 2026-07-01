
export function getLocalStream(): Promise<any> {
    return new Promise((resolve, reject) => {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(function (stream) {
                resolve("success")
                console.log('You let me use your mic!')
            })
            .catch(function (err) {
                resolve("error_microphone")
                console.log('No mic for you!')
            });
    })
}