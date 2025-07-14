const API_URL = 'http://localhost:5000/api/v1/auth/login';

export const loginAuth = async (credentials) => {

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve,1000));

    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type':'application/json',
        },
        body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (response.status === 'error' || !response.ok) {
        throw new Error(data.message || 'Error en el inicio de sesión');
    }

    return data;
}
