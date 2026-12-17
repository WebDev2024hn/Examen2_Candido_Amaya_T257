
const { DataTypes } = require('sequelize')
const sequelize = require('../conexion/db')

const Products = sequelize.define('Products', {
    partNumber: {
        type: DataTypes.TEXT,
        primaryKey: true
    },
    categorycode: {
        type: DataTypes.TEXT,
        field: 'categorycode'
    },
    familycode: {
        type: DataTypes.TEXT
    },
    value: {
        type: DataTypes.DOUBLE
    },
    valueCurrency: {
        type: DataTypes.TEXT
    }
}, {
    tableName: 'products',
    timestamps: false
})

module.exports = Products
