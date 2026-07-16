const db = require('./db');
const Product = require('./product');

const RetriveSampleData = async () => {
    try {
           const query = { name: 'DB Book2'};
           const start = performance.now();

           const products = await Product.find(query);
           const end = performance.now();
           const executionTime = end - start;

           console.log('Retrieved products:', products);
           console.log(`Duration time: ${executionTime} milliseconds`);
    } catch (error) {
        console.error('Error in retrieving products:', error);
    }   finally{
        process.exit(0); // Exit the process after retrieval        
    }
};

RetriveSampleData();    
  