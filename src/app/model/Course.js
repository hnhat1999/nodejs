const mongoose = require('mongoose')
const Schema = mongoose.Schema
const slugify = require('slugify')
const mongooseDelete = require('mongoose-delete');

const CourseSchema = new Schema({
    name: { type: String, maxLength: 255 },
    description: { type: String, maxLength: 600 },
    image: { type: String, maxLength: 255 },
    videoId: { type: String, maxLength: 255 },
    level: { type: String, maxLength: 255 },
    slug: { type: String, slug: 'name', unique: true },
}, { timestamps: true });

CourseSchema.pre('save', function (next) {
    if (this.isModified('name')) {
        this.slug = slugify(this.name, { lower: true, strict: true })
    }
    next()
})
CourseSchema.plugin(mongooseDelete, {
    deleted: true,
    deletedAt: true,
    overrideMethods: 'all',
});

// Export model ra
module.exports = mongoose.model('Course', CourseSchema);
