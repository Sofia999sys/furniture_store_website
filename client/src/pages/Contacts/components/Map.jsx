import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import { useEffect, useState } from "react";
import { useSelector } from "react-redux"
function Map() {
    const contactInfo = useSelector((state) => state.contact.general_info)
    const address = contactInfo.address
    const [position, setPosition] = useState(null)
    useEffect(() => {
        async function directGeocode() {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`)
            const data = await response.json()
            const coords = [data[0].lat, data[0].lon]
            setPosition(coords)
            
        }
        directGeocode()
    }, [])

    return (
        <>
        {
            position && (
        
        <MapContainer center={position} zoom={13} style={{ height: "50vh", width: "100%"}}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={position}></Marker>
        </MapContainer>
            )
        }
        </>
    )

}
export default Map;