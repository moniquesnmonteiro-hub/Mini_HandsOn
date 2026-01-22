import express from 'express';
import cors from 'cors';
import userRouter from './routes/UserRoutes.js';
import { appDataSource } from './datasource/DataSource.js';

const app = express ();
const PORT = 6060;

app.use(cors())
app.use(express.json());

app.get('/Live', (req, res)=>{
    res.end('API is live');
})

app.use('/api', userRouter);

appDataSource.initialize()
    .then(() => {
        console.log("Conectad ao banco")
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    })
    .catch((error) => {
        console.log(error)
    })
