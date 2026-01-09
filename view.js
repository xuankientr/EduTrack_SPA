const View = {
  renderCourses(courses) {
    const app = document.getElementById('app');
    app.innerHTML = '';
    courses.forEach((c) => {
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `
        <h4>${c.title}</h4>
        <button onclick="Controller.viewCourse(${c.id})">View</button>
      `;
      app.appendChild(div);
    });
  },

  renderAnalytics(stats) {
    const app = document.getElementById('app');
    app.innerHTML = '<h3>Analytics</h3>';
    for (let k in stats) {
      app.innerHTML += `<p>${k}: ${stats[k]}</p>`;
    }
  },
};
