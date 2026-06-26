import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = join(__dirname, 'db.json');

const defaultData = {
  users: [],
  blogs: [],
  comments: [],
  categories: [
    { id: 'cat-1', name: 'Technology', slug: 'technology', icon: '💻', color: '#6366f1' },
    { id: 'cat-2', name: 'AI', slug: 'ai', icon: '🤖', color: '#8b5cf6' },
    { id: 'cat-3', name: 'Programming', slug: 'programming', icon: '👨‍💻', color: '#06b6d4' },
    { id: 'cat-4', name: 'Web Development', slug: 'web-development', icon: '🌐', color: '#10b981' },
    { id: 'cat-5', name: 'Machine Learning', slug: 'machine-learning', icon: '🧠', color: '#f59e0b' },
    { id: 'cat-6', name: 'Data Science', slug: 'data-science', icon: '📊', color: '#ef4444' },
    { id: 'cat-7', name: 'Cyber Security', slug: 'cyber-security', icon: '🔒', color: '#ec4899' },
    { id: 'cat-8', name: 'Cloud Computing', slug: 'cloud-computing', icon: '☁️', color: '#3b82f6' },
    { id: 'cat-9', name: 'Career', slug: 'career', icon: '🚀', color: '#14b8a6' },
    { id: 'cat-10', name: 'Tutorials', slug: 'tutorials', icon: '📚', color: '#f97316' },
  ],
  likes: [],
  bookmarks: [],
};

const adapter = new JSONFile(file);
const db = new Low(adapter, defaultData);

// Read data from JSON file (initializes if missing)
await db.read();

// Write default data if db.json was just created
if (!db.data.users) {
  db.data = defaultData;
  await db.write();
}

export default db;
