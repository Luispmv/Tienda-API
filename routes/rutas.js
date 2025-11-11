const usersRouter = require('./usersRouter')

function routerApi(app, { productsService, brandsService, categoriesService }){
    // Importar routers que necesitan servicios
    const productsRouter = require('./productsRouter')(productsService, brandsService, categoriesService);
    const brandsRouter = require('./brandsRouter')(brandsService);
    const categoriesRouter = require('./categoriesRouter')(categoriesService);

    app.use('/products', productsRouter)
    app.use('/users', usersRouter)
    app.use('/categories', categoriesRouter)
    app.use('/brands', brandsRouter)
}

module.exports = routerApi


