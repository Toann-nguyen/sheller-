

export const ShortenText = (text, maxLength) => {
    return (
        <div>
            {text.length > maxLength! ? <>{text.slice(0, maxLength)}... </> : text}
        </div>
    )

};
