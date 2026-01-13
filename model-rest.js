const Model = {
  user: null,
  courses: [],

  setUser(token) {
    this.user = JSON.parse(atob(token));
  },

  loadCourses(cat) {
    this.courses = API.getCourses(cat);
    return this.courses;
  }
};

