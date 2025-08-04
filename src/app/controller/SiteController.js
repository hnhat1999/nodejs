const course = require('../model/Course')

class SiteController {
    // get /
    // index(request, response, next) {
    //     course.find({})
    //         .then(courses => { 
    //             courses = courses.map(course => course.toObject())
    //             response.render('home', {courses})
    //         })
    //         .catch(error => next(error))
    // }

    index(request, response, next) {
        course.find({})
            .lean()
            .then(courses => {
                response.render('home', { courses });
            })
            .catch(error => next(error));
    }
    s

    // get /search
    search(request, response) {
        response.send('seearch')
    }
}
module.exports = new SiteController