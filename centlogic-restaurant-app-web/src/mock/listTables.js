export const listTables = [
    {
        id: 1,
        tableNumber: 1,
        totalAmount: 10000,
        assignedtoWaiter: {
            name: "John Doe",   
        },
        status: "Ocupada",
        elapsedTime: "2023-08-30T12:00:00Z",
    },
    {
        id: 2,
        tableNumber: 2,
        totalAmount: null,
        assignedtoWaiter: {
            name: null,
        },
        status: "Disponible",
        elapsedTime: "2023-08-30T12:30:00Z"
    },
    {
        id: 3,
        tableNumber: 3,
        totalAmount: null,
        assignedtoWaiter: {
            name: null,
        },
        status: "No disponible",
        timeSpended: "2023-08-30T12:30:00Z"
    },
]