const API = (() => {
  const cache = {};
  const TTL = 60000;
  const SECRET = 'jwt-secret';

  const courses = [
    { id: 1, title: 'React Basics', cat: 'web' },
    { id: 2, title: 'Node.js API', cat: 'web' },
    { id: 3, title: 'AI for Beginners', cat: 'ai' },
    { id: 4, title: 'Blockchain 101', cat: 'blockchain' },
  ];

  function cacheGet(key) {
    const item = cache[key];
    if (!item || Date.now() > item.expire) {
      console.log('[CACHE MISS]', key);
      return null;
    }
    console.log('[CACHE HIT]', key);
    return item.data;
  }

  function cacheSet(key, data) {
    cache[key] = { data, expire: Date.now() + TTL };
  }

  function login(email, pass) {
    if (email === 'student@edu.com' && pass === '123456') {
      return btoa(JSON.stringify({ email, exp: Date.now() + 3600000 }));
    }
    return null;
  }

  function getCourses(cat) {
    const key = 'courses_' + cat;
    const cached = cacheGet(key);
    if (cached) return cached;

    const data = cat === 'all' ? courses : courses.filter((c) => c.cat === cat);
    cacheSet(key, data);
    return data;
  }

  return { login, getCourses };
})();
