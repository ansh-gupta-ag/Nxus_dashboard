const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

export const fetchUsers = async (): Promise<User[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/users`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Transform data to have Indian names and context
        const indianNames = [
            "Aarav Patel", "Vihaan Singh", "Aditya Sharma", "Sai Gupta", "Reyansh Kumar",
            "Arjun Verma", "Kiara Mehta", "Ananya Reddy", "Ishaan Malhotra", "Prisha Joshi"
        ];

        const indianCities = [
            "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
            "Pune", "Jaipur", "Ahmedabad", "Kolkata", "Surat"
        ];

        return data.map((user: any, index: number) => ({
            ...user,
            name: indianNames[index] || user.name,
            username: (indianNames[index] || user.name).split(' ')[0].toLowerCase() + (Math.floor(Math.random() * 100)),
            address: {
                ...user.address,
                city: indianCities[index] || user.address.city,
                zipcode: `${Math.floor(100000 + Math.random() * 900000)}`
            },
            phone: `+91 ${Math.floor(7000000000 + Math.random() * 999999999)}`,
        }));

    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};
