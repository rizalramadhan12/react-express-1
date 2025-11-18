const express = require('express');
const cors = require ('cors');
const { sequelize } = require('./models');
const app = express();
const PORT = 3000;

const categoryRoutes = require('./routes/category.route');
const productRoutes = require('./routes/product.route');  

app.use(cors());
app.use(express.json());

sequelize.sync()
    .then(() => console.log("mysql db connected"))
    .catch(err => console.error("mysql db connect failed:", err.message));

app.use('/category', categoryRoutes);
app.use('/product', productRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
