export const billData = {
    folio: "A001-00000123",
    series: "A",
    invoiceNumber: "001-00000123",
    uuid: "12345678-1234-5678-9012-123456789012",
    issueDate: "2025-09-23T14:30:00",
    stampDate: "2025-09-23T14:31:15",
    issuer: {
        businessName: "CentLogic Restaurant S.A. de C.V.",
        rfc: "CRE123456ABC",
        taxRegime: "601 - General de Ley Personas Morales",
        address: {
            street: "Av. Reforma 123",
            neighborhood: "Centro",
            municipality: "Ciudad de México",
            state: "CDMX",
            postalCode: "06000",
            country: "México"
        }
    },
    receiver: {
        businessName: "Juan Pérez García",
        rfc: "PEGJ850315ABC",
        taxRegime: "605 - Sueldos y Salarios e Ingresos Asimilados a Salarios",
        cfdiUsage: "G01 - Adquisición de mercancías",
        address: {
            street: "Calle Falsa 456",
            neighborhood: "Roma Norte",
            municipality: "Ciudad de México",
            state: "CDMX",
            postalCode: "06700",
            country: "México"
        }
    },
    concepts: [
        {
            key: "concept-1",
            quantity: 2,
            unit: "PZA",
            description: "Pizza Margherita Grande",
            unitValue: 250.00,
            amount: 500.00,
            discount: 0.00
        },
        {
            key: "concept-2",
            quantity: 3,
            unit: "PZA",
            description: "Refresco Coca-Cola 355ml",
            unitValue: 35.00,
            amount: 105.00,
            discount: 0.00
        },
        {
            key: "concept-3",
            quantity: 1,
            unit: "SRV",
            description: "Servicio de Mesa",
            unitValue: 60.50,
            amount: 60.50,
            discount: 0.00
        }
    ],
    subtotal: 665.50,
    discounts: 0.00,
    taxes: {
        vat: {
            base: 665.50,
            rate: 0.16,
            amount: 106.48
        }
    },
    total: 771.98,
    paymentMethod: "PUE - Pago en una sola exhibición",
    paymentForm: "03 - Transferencia electrónica de fondos",
    currency: "MXN",
    exchangeRate: "1.0000"
};