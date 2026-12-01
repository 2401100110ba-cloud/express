
const express = require('express');
const app = express();

var helloRouter = require('./routes/hello');

app.set('views', './views');
app.set('view engine', 'jade');

app.use('/hello', helloRouter);

const PORT = 30051;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

