const express = require('express')
const morgan = require('morgan')
const { engine } = require('express-handlebars')
const path = require('path')
const methodOverride = require('method-override')
const SortMiddleware = require('./app/middleware/SortMiddleware')

const app = express();
const port = 3000;

const route = require('./routes')
const db = require('./config/db')


// Kết nối DB
db.connectDB();

// Middleware để parse body từ form
app.use(express.urlencoded({ extended: true }))


//method override
app.use(methodOverride('_method'))

// Cấu hình Handlebars với đuôi .handlebars
app.engine('handlebars', engine({
  extname: 'handlebars',
  helpers: {
    inc: (value) => value + 1,
    sortable: (field, sort) => {
      const sortType = field == sort.column ? sort.type : 'default';

      const icons = {
        default: 'fa-solid fa-sort',
        '1': 'fa-solid fa-arrow-down-short-wide',
        '-1': 'fa-solid fa-arrow-up-wide-short'
      }
      const types = {
        default: '-1',
        '1': '-1',
        '-1': '1'
      }
      const icon = icons[sortType]
      const type = types[sortType]
      return `<a href="?_sort&column=${field}&type=${type}"><i class="${icon}"></i></a>`;
    }
  }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'resources', 'views'));

// Cấu hình file tĩnh
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình morgan
app.use(morgan('combined'));

// Custom middleware
app.use(SortMiddleware);

// Cấu hình routes
route(app);

// Khởi chạy server
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
