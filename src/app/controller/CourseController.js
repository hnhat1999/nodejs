const Course = require('../model/Course')

class CourseController {

    // [Get] /courses/:slug
    show(request, response, next) {
        Course.findOne({ slug: request.params.slug })
            .lean()
            .then(course => {
                response.render('courses/show', { Course })
            })
            .catch(next)
    }
    // [Get] /courses/create
    create(request, response, next) {
        response.render('courses/create')
    }
    // [Get] /courses/store
    store(request, response, next) {
        // response.json(request.body)
        const Courses = new Course(request.body)
        Courses.save().then(() => response.redirect('/me/stored/courses'))
    }
    // [Get] /courses/:id /edit
    edit(request, response, next) {
        Course.findById(request.params.id)
            .lean()
            .then(course => {
                response.render('courses/edit', { course })
            })
            .catch(next)
    }
    // [Put] /courses/:id
    update(request, response, next) {
        Course.updateOne({ _id: request.params.id }, request.body) // id nào, nội dung gì
            .then(() => response.redirect('/me/stored/courses'))
            .catch(next);
    }
    // [Delete] /courses/:id
    delete(request, response, next) {
        Course.delete({ _id: request.params.id })
            .then(() => response.redirect('/me/stored/courses'))
            .catch(next);
    }
    // [Delete] /courses/:id
    destroy(request, response, next) {
        Course.deleteOne({ _id: request.params.id })
            .then(() => response.redirect('/me/stored/courses'))
            .catch(next);
    }
    // [Patch] /courses/:id/restore
    restore(request, response, next) {
        Course.restore({ _id: request.params.id })
            .then(() => response.redirect('/me/trash/courses'))
            .catch(next);
    }
    // [post] /courses/handle-form-action
    handleFormAction(request, response, next) {
        switch (request.body.action) {
            case 'delete':
                Course.delete({ _id: { $in: request.body.courseIds } })
                    .then(() => response.redirect('/me/stored/courses'))
                    .catch(next);
                break;
            default:
                response.json({ message: "action is invalid" });
        }
    }

}
module.exports = new CourseController