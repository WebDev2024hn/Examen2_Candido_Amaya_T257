
const express = require('express')
const sequelize = require('./conexion/db')
const cors = require('cors')
const Products = require('./modelos/Products')


const app = express()

app.use(express.json())
app.use(cors())

// Promedio
app.get('/promedio-por-categoria', async (req, resp) => {

    try {

        const result = await Products.findAll({

            attributes: [
                'categorycode',
                [sequelize.fn('AVG', sequelize.col('value')), 'promedio']
            ],

            group: ['categorycode']

        })

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ mensaje: 'No hay data' })
        }

    } catch (error) {

        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error })
    }
})

// Productos por marca
app.get('/cantidad-por-marca', async (req, resp) => {

    try {

        const result = await Products.findAll({

            attributes: [
                'familycode',
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad']
            ],

            group: ['familycode']

        })

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ mensaje: 'No hay data' })
        }

    } catch (error) {

        resp.status(500).json({ mensaje: 'Ocurrio un error: ' + error })
    }
})

app.listen(5000, () => {
    console.log('ejecutando backend')
})
