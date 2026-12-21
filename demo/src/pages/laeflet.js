import { Notebook } from "@zikojs/notebook"
const cell0 = `import {
    LeafletMap,
    Tile,
    Marker,
    Circle,
    Polygon,
} from "@zikojs/leaflet";

const response = await fetch(
    "https://communes.pages.dev/api/communes/02.265.01.03/boundary.geojson"
);

const geojson = await response.json();

const geometry = geojson.type === "Feature"
    ? geojson.geometry
    : geojson;

const toLeafletCoordinates = (coordinates) =>
    typeof coordinates[0] === "number"
        ? [coordinates[1], coordinates[0]]
        : coordinates.map(toLeafletCoordinates);

const guercifBorder = Polygon({
    positions: toLeafletCoordinates(geometry.coordinates),
    color: "#ef4444",
    fillColor: "#f87171",
    fillOpacity: 0.15,
    weight: 3,
});

const map = LeafletMap(
    {
        center: [34.2257, -3.3534],
        zoom: 12,
        height: "500px",
    },

    Tile({
        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution: "&copy; OpenStreetMap contributors",
    }),

    Marker({
        position: [34.2257, -3.3534],
        popup: "<b>Guercif, Morocco</b>",
        events: {
            onClick: (e) => console.log("Marker clicked", e.latlng),
        },
    }),

    Circle({
        center: [34.2274, -3.3434],
        radius: 500,
        color: "#4f46e5",
        fillColor: "#6366f1",
        fillOpacity: 0.4,
        popup: "Coverage Zone",
    }),

    guercifBorder
);`

export default function Page(){
    return Notebook({
        cells : [
            {
                code : cell0
            }
        ]
    })
}