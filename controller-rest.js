const Model = {
  user: null,
  courses: [],

  setUser(token) {
    this.user = JSON.parse(atob(token));
  },

  loadCourses(cat) {
    this.courses = API.getCourses(cat);
    return this.courses;
  },
};

const Controller = {
  init() {
    this.load('all');
  },

  load(cat) {
    Stream.emit('category_view', cat);
    const data = Model.loadCourses(cat);
    View.renderCourses(data);
  },

  viewCourse(id) {
    Stream.emit('course_view', id);
    alert('Viewing course ID ' + id);
  },

  login() {
    const token = API.login('student@edu.com', '123456');
    if (token) {
      Model.setUser(token);
      Stream.emit('login', Model.user.email);
      alert('Login success');
    }
  },

  analytics() {
    View.renderAnalytics(Stream.getStats());
  },
};
