class NewsController {
    index(request, response) {
        response.render('news')
    }

    // get /new/:slug
    show(request, response) {
        response.send('concac')
    }
}
module.exports = new NewsController