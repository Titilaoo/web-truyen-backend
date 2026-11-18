const API = 'http://localhost:4000/api';
const login = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'admin01@mytruyen.com', password: '123456' }) }).then(r => r.json());
const auth = { Authorization: `Bearer ${login.data.accessToken}`, 'Content-Type': 'application/json' };
const res = await fetch(`${API}/stories/4f51d94e-b1ff-4fb0-8d1c-000000000000/chapters`).catch(() => null);
const list = await fetch(`${API}/stories?search=ZZ Cloud Only&includeDrafts=true`, { headers: auth }).then(r => r.json());
const story = list.data.items[0];
const r = await fetch(`${API}/stories/${story.id}/chapters`, { method: 'POST', headers: auth, body: JSON.stringify({ number: 1, title: 'Chương 1: Khởi đầu', content: 'Đoạn một.\n\nĐoạn hai.' }) });
console.log('status:', r.status, JSON.stringify(await r.json()).slice(0, 400));
console.log('STORY=' + story.id);
