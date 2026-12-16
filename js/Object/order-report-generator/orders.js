export const orders = [
    {
        id: 1001,
        status: "paid",
        customer: {
            id: 1,
            name: "Alex Morgan",
            address: {
                city: "Berlin",
                street: "Friedrichstrasse 12"
            }
        },
        items: [
            { sku: "KB-001", title: "Mechanical Keyboard", price: 100, quantity: 1 },
            { sku: "MS-001", title: "Wireless Mouse", price: 50, quantity: 2 }
        ]
    },
    {
        id: 1002,
        status: "paid",
        customer: {
            id: 2,
            name: "Emma Wilson",
            address: {
                city: "Munich",
                street: "Maximilianstrasse 25"
            }
        },
        items: [
            { sku: "MN-001", title: "Gaming Monitor", price: 100, quantity: 2 },
            { sku: "KB-001", title: "Mechanical Keyboard", price: 100, quantity: 1 }
        ]
    },
    {
        id: 1003,
        status: "paid",
        customer: {
            id: 3,
            name: "Oliver Smith",
            address: {
                city: "Hamburg",
                street: "Reeperbahn 18"
            }
        },
        items: [
            { sku: "HD-001", title: "Headphones", price: 50, quantity: 1 },
            { sku: "MS-001", title: "Wireless Mouse", price: 50, quantity: 1 }
        ]
    },
    {
        id: 1004,
        status: "paid",
        customer: {
            id: 1,
            name: "Alex Morgan",
            address: {
                city: "Berlin",
                street: "Friedrichstrasse 12"
            }
        },
        items: [
            { sku: "CB-001", title: "USB-C Cable", price: 10, quantity: 3 },
            { sku: "HD-001", title: "Headphones", price: 50, quantity: 1 }
        ]
    },
    {
        id: 1005,
        status: "paid",
        customer: {
            id: 4,
            name: "Sophia Brown",
            address: {
                city: "Frankfurt",
                street: "Berger Strasse 40"
            }
        },
        items: [
            { sku: "MN-001", title: "Gaming Monitor", price: 100, quantity: 1 },
            { sku: "HD-001", title: "Headphones", price: 50, quantity: 2 }
        ]
    },
    {
        id: 1006,
        status: "pending",
        customer: {
            id: 2,
            name: "Emma Wilson",
            address: {
                city: "Munich",
                street: "Maximilianstrasse 25"
            }
        },
        items: []
    },
    {
        id: 1007,
        status: "paid",
        customer: {
            id: 5,
            name: "Liam Taylor",
            address: {
                city: "Cologne",
                street: "Hohenzollernring 7"
            }
        },
        items: [
            { sku: "KB-001", title: "Mechanical Keyboard", price: 100, quantity: 1 },
            { sku: "CB-001", title: "USB-C Cable", price: 10, quantity: 2 }
        ]
    },
    {
        id: 1008,
        status: "cancelled",
        customer: {
            id: 3,
            name: "Oliver Smith",
            address: {
                city: "Hamburg",
                street: "Reeperbahn 18"
            }
        },
        items: [
            { sku: "MS-001", title: "Wireless Mouse", price: 50, quantity: 1 }
        ]
    },
    {
        id: 1009,
        status: "pending",
        customer: {
            id: 4,
            name: "Sophia Brown",
            address: {
                city: "Frankfurt",
                street: "Berger Strasse 40"
            }
        },
        items: [
            { sku: "HD-001", title: "Headphones", price: 50, quantity: 1 },
            { sku: "CB-001", title: "USB-C Cable", price: 10, quantity: 1 }
        ]
    },
    {
        id: 1010,
        status: "paid",
        customer: {
            id: 6,
            name: "Noah Davis",
            address: {
                city: "Dresden",
                street: "Prager Strasse 15"
            }
        },
        items: []
    }
];
