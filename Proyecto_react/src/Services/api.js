const API_URL = import.meta.env.VITE_API_URL || "https://barberialuck.onrender.com";

async function request(endpoint, options = {}) {

    const response = await fetch(`${API_URL}${endpoint}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        },
        ...options
    });

    if (!response.ok) {
        throw new Error("Error en la petición");
    }

    return response.json();
}

export default request;