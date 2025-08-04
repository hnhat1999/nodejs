const Course = require('../model/Course')

class MeController {
    /**
     * [GET] /me/stored/courses
     * @param {import('express').Request} req
     * @param {import('express').Response} res
     * @param {import('express').NextFunction} next
     */
    storedCourses(req, res, next) {

        let courseQuery = Course.find({}).lean();
        // Kiểm tra nếu query có thuộc tính 'sort'
        // if ('_sort' in req.query) {
        //     const sortColumn = req.query.column;
        //     const sortType = Number(req.query.type); // ép kiểu
        //     // kiểm tra hợp lệ
        //     if (sortColumn && (sortType === 1 || sortType === -1)) {
        //         courseQuery = courseQuery.sort({ [sortColumn]: sortType });
        //     }
        // }
        Promise.all([
            courseQuery,
            Course.countDocumentsWithDeleted({ deleted: true }),
        ])
            .then(([courses, deletedCount]) =>
                res.render('me/stored-courses', {
                    deletedCount,
                    courses,
                })
            )
            .catch(next);
    }

    /**
     * [GET] /me/trash/courses
     * @param {import('express').Request} request
     * @param {import('express').Response} response
     * @param {import('express').NextFunction} next
     */
    trashCourses(request, response, next) {
        Course.findWithDeleted({ deleted: true })
            .lean()
            .then(courses => {
                response.render('me/trash-courses', { courses });
            })
            .catch(next);
    }
}

module.exports = new MeController();
