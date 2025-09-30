import { useEffect, useState } from "react";

function MyComponent({ type, id }) {
    const [data, setData] = useState(null);

    const fetchPeople = async (id) => {
        try {
            const res = await fetch(`https://www.swapi.tech/api/people/${id}`);
            const data = await res.json();
            if (data.result) setData(data.result.properties);
        } catch (err) {
            console.error("Error en fetchPeople:", err);
        }
    };

    const fetchPlanets = async (id) => {
        try {
            const res = await fetch(`https://www.swapi.tech/api/planets/${id}`);
            const data = await res.json();
            if (data.result) setData(data.result.properties);
        } catch (err) {
            console.error("Error en fetchPlanets:", err);
        }
    };

    const fetchVehicles = async (id) => {
        try {
            const res = await fetch(`https://www.swapi.tech/api/vehicles/${id}`);
            const data = await res.json();
            if (data.result) setData(data.result.properties);
        } catch (err) {
            console.error("Error en fetchVehicles:", err);
        }
    };

    useEffect(() => {
        if (!type || !id) return;

        if (type === "personajes") fetchPeople(id);
        if (type === "planetas") fetchPlanets(id);
        if (type === "vehiculos") fetchVehicles(id);
    }, [type, id]);

    return (
        <div>
            {data ? (
                <pre>{JSON.stringify(data, null, 2)}</pre>
            ) : (
                <p>Cargando datos...</p>
            )}
        </div>
    );
}

export default MyComponent;