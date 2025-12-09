// client/src/mockData.js

export const MOCK_BLOOD_BANKS = [
    {
        id: 1,
        name: "City Central Blood Bank & Transfusion Center",
        location: "Dhanmondi, Dhaka",
        phone: "01711-223344",
        email: "contact@citybloodbank.com",
        verified: true,
        inventory: {
            "A+": 15, "A-": 4,
            "B+": 22, "B-": 2,
            "O+": 30, "O-": 5,
            "AB+": 8, "AB-": 1
        }
    },
    {
        id: 2,
        name: "Red Crescent Society Blood Program",
        location: "Moghbazar, Dhaka",
        phone: "02-99887766",
        email: "info@redcrescentblood.org",
        verified: true,
        inventory: {
            "A+": 5, "A-": 1,
            "B+": 10, "B-": 0,
            "O+": 12, "O-": 3,
            "AB+": 2, "AB-": 0
        }
    },
    {
        id: 3,
        name: "Medicare Hospital Blood Bank",
        location: "Gulshan 2, Dhaka",
        phone: "01999-888777",
        email: "bloodbank@medicarebd.com",
        verified: true,
        inventory: {
            "A+": 50, "A-": 10,
            "B+": 45, "B-": 5,
            "O+": 60, "O-": 15,
            "AB+": 20, "AB-": 8
        }
    }
];