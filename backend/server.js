const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// SERVIR FRONTEND
app.use(express.static(path.join(__dirname, 'public')));

// TOKEN PAYPHONE (sandbox)
const PAYPHONE_TOKEN = 'mCHPY29ovuAvvs1uSWJqZRoDRXXOU2vg5dcu4Kg9j9wPHxCBYEwQGse4wgZx4S9M7bwxWFOIHg0VFQavXF8W_Q7PKhnOPa1YL8mOReS0kfPv5NUgQ9qRObWblUsp2zhNiVU114uq7NKfQFddKTYtY1pmiZb3aW9nQNVe_Hj77a39oSE19EAls5w7WLK3sCHEZYgEBnnKPRyyuW65Sp29PMH8Z-4q3uGao5LXOBJtZyR--NDUlGZjich9YRdMb1FHoD_QFXDD2v6XnHH62LXn6qd6kMrTvZE4pXHOimu_FIsdgkGia2hMH2Gx68X2RjR37rCkyA';

app.post('/api/pago', async (req, res) => {
    try {
        const { monto } = req.body;

        if (!monto || isNaN(monto) || monto <= 0) {
            return res.status(400).json({ error: 'Monto inválido' });
        }

        const centavos = Math.round(monto * 100);

        const pago = {
            amount: centavos,
            amountWithoutTax: centavos,
            tax: 0,
            currency: "USD",
            reference: "Pago prueba sandbox",
            clientTransactionId: "txn-" + Date.now(),
            responseUrl: "http://127.0.0.1:3000/response"
        };

        const response = await axios.post(
            'https://pay.payphonetodoesposible.com/api/button/Prepare',
            pago,
            {
                headers: {
                    Authorization: `Bearer ${PAYPHONE_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({
            error: "Error en el pago",
            detalle: error.response?.data || error.message
        });
    }
});

// URL DE RESPUESTA (OBLIGATORIA)
app.get('/response', (req, res) => {
    res.send('Pago procesado correctamente');
});

app.listen(3000, () => {
    console.log('Servidor activo en http://localhost:3000');
});
