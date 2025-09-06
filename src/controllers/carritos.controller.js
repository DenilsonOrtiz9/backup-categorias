const { response } = require('express');
const querystring = require('querystring');

const index = (req, response) => {
    const query = querystring.stringify(req.query);
    fetch('https://fakestoreapi.com/carts?' + query)
        .then(res => res.json())
        .then(carts => {
            response.render('carritos', { carts });
        });
};

module.exports = {
    index
};
