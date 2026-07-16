const db = require('./db');
const Product = require('./product');

const insertSampleData = async () => {
    try {
        await Product.insertMany([

            { 
                name: 'DB Book1', 
                price: 50000, 
                description: 'HLD Learning part 1- Swetha' 
            },

             { 
                name: 'DB Book2', 
                price: 30000, 
                description: 'HLD Learning part2' 
            },
        ]);

        console.log('Sample data inserted successfully');
        process.exit(0); // Exit the process after successful insertion

    } catch (error) {
        console.error('Error inserting sample data:', error);
        process.exit(1); // Exit the process with an error code
    }   
};

insertSampleData();
