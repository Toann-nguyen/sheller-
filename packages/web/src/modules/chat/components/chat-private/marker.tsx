import React from 'react'

interface MarkerProps {
    className?: string
    lat: number
    lng: number
    // markerId: string
    onClick?: (
        e: React.MouseEvent<HTMLImageElement, MouseEvent>,
        props: { lat: number; lng: number; },
    ) => void
}

const Marker = ({ className, lat, lng, onClick, ...props }: MarkerProps) =>
    lat && lng ? (
        <img
            className={className}
            src={`/images/app/marker-pin.png`}
            // lat={lat}
            // lng={lng}
            onClick={(e) => (onClick ? onClick(e, { lat, lng }) : null)}
            style={{ cursor: 'pointer', fontSize: 40 }}
            // alt={markerId}
            width={35}
            height={35}
            {...props}
        />
    ) : null

export default Marker