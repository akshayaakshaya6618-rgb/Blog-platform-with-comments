import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import bcrypt from 'bcryptjs';
import { nanoid } from 'nanoid';

const __dirname = dirname(fileURLToPath(import.meta.url));
const file = join(__dirname, 'db.json');

// ─── Helper Functions ──────────────────────────────────────────────────────────

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomDate = (start, end) => {
  const d = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return d.toISOString();
};
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// ─── Data ───────────────────────────────────────────────────────────────────────

const categories = [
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
];

const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Quinn', 'Avery', 'Peyton', 'Dakota', 'Skyler', 'Rowan', 'Finley', 'Harper', 'Emerson', 'Sage', 'Blake', 'Cameron', 'Drew', 'Jamie'];
const lastNames = ['Chen', 'Williams', 'Patel', 'Rodriguez', 'Kim', 'Thompson', 'Garcia', 'Anderson', 'Martinez', 'Jackson', 'Lee', 'Harris', 'Clark', 'Lewis', 'Walker', 'Hall', 'Young', 'Allen', 'Scott', 'Wright'];

const bios = [
  'Full-stack developer passionate about building scalable web applications.',
  'AI researcher exploring the intersection of machine learning and creativity.',
  'Senior software engineer with 10+ years of experience in cloud architecture.',
  'Tech writer and open source contributor. Love sharing knowledge.',
  'Data scientist turning complex datasets into actionable insights.',
  'Cybersecurity specialist focused on application security and DevSecOps.',
  'Frontend developer obsessed with pixel-perfect UI and smooth animations.',
  'Backend engineer building robust APIs and microservices.',
  'DevOps engineer automating everything. Infrastructure as code advocate.',
  'Product designer who codes. Bridging the gap between design and development.',
  'Machine learning engineer working on NLP and computer vision projects.',
  'Cloud architect helping startups scale their infrastructure.',
  'Mobile developer crafting beautiful cross-platform applications.',
  'Technical lead mentoring teams and driving engineering excellence.',
  'Blockchain developer exploring decentralized application patterns.',
  'QA engineer ensuring software quality through automated testing.',
  'Systems programmer with a passion for performance optimization.',
  'Startup founder sharing lessons learned from building products.',
  'University professor teaching computer science and researching AI.',
  'Freelance developer helping businesses build their digital presence.',
];

const blogTitles = [
  'The Future of AI: What to Expect in 2025 and Beyond',
  'Building Scalable APIs with Node.js and Express',
  'React 19: Everything You Need to Know About the Latest Release',
  'A Complete Guide to TypeScript for Beginners',
  'Machine Learning in Production: Best Practices',
  'Cybersecurity Threats You Should Know About in 2025',
  'Getting Started with Cloud Computing on AWS',
  'The Art of Clean Code: Writing Maintainable Software',
  'Introduction to Data Science with Python',
  'How to Build a Successful Career in Tech',
  'Understanding Docker and Kubernetes for Developers',
  'Web Development Trends That Will Dominate This Year',
  'Deep Learning with TensorFlow: A Practical Guide',
  'The Rise of Edge Computing: What Developers Need to Know',
  'Building Real-time Applications with WebSockets',
  'GraphQL vs REST: Which One Should You Choose?',
  'Introduction to Rust Programming Language',
  'Mastering Git: Advanced Tips and Tricks',
  'How to Design APIs That Developers Love',
  'The Complete Guide to Authentication in Web Apps',
  'Microservices Architecture: Pros, Cons, and Best Practices',
  'Building Progressive Web Apps from Scratch',
  'Data Visualization Best Practices with D3.js',
  'Understanding Blockchain Technology for Developers',
  'DevOps Culture: Bridging Development and Operations',
  'Tailwind CSS: Why It Changed the Way I Build UIs',
  'Exploring Generative AI: From GPT to Stable Diffusion',
  'Performance Optimization Techniques for React Apps',
  'Introduction to Natural Language Processing',
  'Building CLI Tools with Node.js',
  'The State of JavaScript Frameworks in 2025',
  'Continuous Integration and Continuous Deployment Explained',
  'How to Build a Design System from Scratch',
  'Understanding OAuth 2.0 and OpenID Connect',
  'Serverless Computing: When and Why to Use It',
  'A Deep Dive into CSS Grid and Flexbox',
  'Testing Strategies for Modern Web Applications',
  'Introduction to Computer Vision with OpenCV',
  'Building E-commerce Platforms with Modern Tech Stack',
  'The Psychology of Good Software Design',
  'How to Contribute to Open Source Projects',
  'Understanding Database Indexing and Query Optimization',
  'Building Accessible Web Applications',
  'Introduction to Quantum Computing for Developers',
  'Mobile-First Design: Principles and Best Practices',
  'How to Ace Your Technical Interview',
  'Building Chatbots with AI and Natural Language Understanding',
  'The Complete Guide to Web Security',
  'From Monolith to Microservices: A Migration Guide',
  'Understanding Event-Driven Architecture',
];

const tagsList = [
  ['javascript', 'nodejs', 'backend'],
  ['react', 'frontend', 'ui'],
  ['python', 'data-science', 'analytics'],
  ['ai', 'machine-learning', 'deep-learning'],
  ['devops', 'docker', 'kubernetes'],
  ['security', 'encryption', 'authentication'],
  ['cloud', 'aws', 'serverless'],
  ['typescript', 'programming', 'best-practices'],
  ['css', 'design', 'responsive'],
  ['career', 'interview', 'growth'],
  ['api', 'rest', 'graphql'],
  ['database', 'sql', 'optimization'],
  ['testing', 'quality', 'automation'],
  ['mobile', 'react-native', 'flutter'],
  ['blockchain', 'web3', 'crypto'],
];

const generateBlogContent = (title) => {
  return `<h2>Introduction</h2>
<p>In today's rapidly evolving tech landscape, understanding <strong>${title.toLowerCase()}</strong> has become more important than ever. Whether you're a seasoned developer or just starting out, this comprehensive guide will walk you through everything you need to know.</p>

<p>The technology industry moves fast, and staying up-to-date with the latest trends, tools, and best practices is crucial for anyone looking to build a successful career in software development. In this article, we'll explore the key concepts, practical applications, and future implications of this topic.</p>

<h2>Why This Matters</h2>
<p>Understanding the fundamentals is essential before diving into implementation details. Let's start by examining why this topic has gained so much traction in recent years and how it impacts modern software development.</p>

<blockquote><p>"The best way to predict the future is to create it." — Alan Kay</p></blockquote>

<p>The rapid pace of technological advancement means that developers need to continuously adapt and learn. Here are some key reasons why this topic deserves your attention:</p>

<ul>
<li><strong>Industry Demand:</strong> Companies across all sectors are actively seeking professionals with expertise in this area.</li>
<li><strong>Career Growth:</strong> Mastering these concepts can significantly accelerate your career progression.</li>
<li><strong>Innovation:</strong> Understanding these principles enables you to build more innovative and efficient solutions.</li>
<li><strong>Community:</strong> A thriving open-source community provides resources, tools, and support.</li>
</ul>

<h2>Getting Started</h2>
<p>Before we dive into the technical details, let's make sure you have the right foundation. Here's what you'll need to follow along with this guide:</p>

<pre><code>// Setting up your development environment
const config = {
  environment: 'development',
  version: '2.0.0',
  features: ['hot-reload', 'debugging', 'testing']
};

console.log('Ready to start learning!');
</code></pre>

<h2>Core Concepts</h2>
<p>At its core, this technology is built on several fundamental principles that every developer should understand. Let's break them down one by one:</p>

<h3>1. Architecture</h3>
<p>Good architecture is the foundation of any successful project. It determines how your application scales, how easy it is to maintain, and how quickly your team can iterate on new features.</p>

<p>When designing your architecture, consider these factors:</p>
<ol>
<li>Scalability requirements</li>
<li>Team size and expertise</li>
<li>Performance constraints</li>
<li>Deployment environment</li>
<li>Long-term maintenance</li>
</ol>

<h3>2. Implementation</h3>
<p>Once you have a solid architectural foundation, the implementation phase is where the rubber meets the road. Focus on writing clean, maintainable code that follows established patterns and best practices.</p>

<pre><code>// Example implementation pattern
class Service {
  constructor(config) {
    this.config = config;
    this.initialize();
  }

  async initialize() {
    // Setup logic here
    console.log('Service initialized successfully');
  }

  async process(data) {
    // Core processing logic
    return this.transform(data);
  }
}
</code></pre>

<h3>3. Testing</h3>
<p>No software is complete without thorough testing. Implement a comprehensive testing strategy that includes unit tests, integration tests, and end-to-end tests to ensure your application works correctly under all conditions.</p>

<h2>Best Practices</h2>
<p>After years of working with these technologies, here are some best practices that I've found invaluable:</p>

<ul>
<li><strong>Start Small:</strong> Begin with a minimal viable implementation and iterate.</li>
<li><strong>Document Everything:</strong> Good documentation saves countless hours of debugging.</li>
<li><strong>Test Early:</strong> Write tests alongside your code, not as an afterthought.</li>
<li><strong>Stay Current:</strong> Follow industry leaders and participate in communities.</li>
<li><strong>Share Knowledge:</strong> Teaching others reinforces your own understanding.</li>
</ul>

<h2>Real-World Applications</h2>
<p>Let's look at some real-world examples of how these concepts are applied in production environments. Companies like Google, Netflix, and Amazon have pioneered many of the patterns we use today.</p>

<p>The key takeaway from studying these implementations is that simplicity and consistency are paramount. The most successful systems are those that do one thing well rather than trying to do everything.</p>

<h2>Conclusion</h2>
<p>We've covered a lot of ground in this article, from fundamental concepts to advanced implementation patterns. The key is to start practicing these concepts in your own projects and gradually build your expertise.</p>

<p>Remember, mastery doesn't come overnight. It's a journey of continuous learning and improvement. Stay curious, keep building, and don't be afraid to experiment with new approaches.</p>

<p><em>If you found this article helpful, please share it with your network and leave a comment below with your thoughts or questions. I'd love to hear about your experiences with these technologies!</em></p>`;
};

const commentTexts = [
  'Great article! This really helped me understand the concepts better.',
  'Thanks for sharing this. I\'ve been looking for a clear explanation like this.',
  'Excellent write-up! I especially liked the section on best practices.',
  'This is exactly what I needed for my current project. Bookmarked!',
  'Very comprehensive guide. Looking forward to more content like this.',
  'I have a different perspective on this. Would love to discuss further.',
  'Well written and easy to follow. Perfect for beginners.',
  'The code examples are really helpful. Thanks for including them.',
  'I\'ve been working with this technology for years and still learned something new.',
  'Could you do a follow-up article on advanced techniques?',
  'This is one of the best articles I\'ve read on this topic.',
  'I tried implementing this in my project and it worked perfectly.',
  'The architecture diagram really helped me visualize the concepts.',
  'I disagree with some points but overall a solid article.',
  'Please write more about testing strategies. That section was gold!',
  'Shared this with my team. Everyone found it useful.',
  'Clear, concise, and practical. Exactly what technical writing should be.',
  'The performance tips in this article saved my application.',
  'How would you approach this differently for a large-scale application?',
  'I love the progressive approach you took in explaining these concepts.',
  'This deserves more attention. Incredibly well-researched.',
  'Your coding style is clean and easy to follow. Great examples!',
  'Been following your blog for a while. Quality content as always.',
  'This is a must-read for anyone getting into this field.',
  'The comparison section was really eye-opening. Thanks for that!',
  'Would love to see a video tutorial version of this article.',
  'Implementing this pattern reduced our bug count significantly.',
  'Any recommendations for further reading on this topic?',
  'The real-world examples made everything click for me.',
  'Fantastic article! Adding this to my learning resources collection.',
];

const coverImages = [
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=400&fit=crop',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
];

// ─── Generate Data ──────────────────────────────────────────────────────────────

async function seed() {
  console.log('🌱 Seeding database...\n');

  // Generate Users
  const users = [];
  const passwordHash = await bcrypt.hash('Password@123', 10);

  // Admin user
  users.push({
    id: 'user-admin',
    firstName: 'Admin',
    lastName: 'User',
    username: 'admin',
    email: 'admin@blogplatform.com',
    password: passwordHash,
    bio: 'Platform administrator. Managing the blog community.',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=admin`,
    role: 'admin',
    website: 'https://blogplatform.com',
    location: 'San Francisco, CA',
    twitter: '@admin',
    github: 'admin',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  });

  // Regular users
  for (let i = 0; i < 20; i++) {
    const firstName = firstNames[i];
    const lastName = lastNames[i];
    const username = `${firstName.toLowerCase()}${lastName.toLowerCase()}`;
    users.push({
      id: `user-${i + 1}`,
      firstName,
      lastName,
      username,
      email: `${username}@example.com`,
      password: passwordHash,
      bio: bios[i],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      role: 'user',
      website: Math.random() > 0.5 ? `https://${username}.dev` : '',
      location: randomItem(['San Francisco, CA', 'New York, NY', 'London, UK', 'Berlin, Germany', 'Tokyo, Japan', 'Toronto, Canada', 'Sydney, Australia', 'Bangalore, India', 'Singapore', 'Amsterdam, Netherlands']),
      twitter: Math.random() > 0.5 ? `@${username}` : '',
      github: Math.random() > 0.5 ? username : '',
      createdAt: randomDate(new Date('2024-01-01'), new Date('2024-06-01')),
      updatedAt: randomDate(new Date('2024-06-01'), new Date('2025-01-01')),
    });
  }

  console.log(`✅ Generated ${users.length} users (including 1 admin)`);

  // Generate Blogs
  const blogs = [];
  const startDate = new Date('2024-03-01');
  const endDate = new Date('2025-06-01');

  for (let i = 0; i < 50; i++) {
    const title = blogTitles[i];
    const author = randomItem(users.filter(u => u.role !== 'admin'));
    const category = randomItem(categories);
    const tags = randomItem(tagsList);
    const content = generateBlogContent(title);
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));
    const publishDate = randomDate(startDate, endDate);
    const isPublished = Math.random() > 0.15; // 85% published, 15% draft

    blogs.push({
      id: `blog-${i + 1}`,
      title,
      slug: slugify(title) + '-' + nanoid(6),
      content,
      excerpt: title.length > 100 ? title.substring(0, 100) + '...' : `Explore the key concepts and practical applications of ${title.toLowerCase()}. A comprehensive guide for developers at all levels.`,
      coverImage: randomItem(coverImages),
      categoryId: category.id,
      category: category.name,
      tags,
      authorId: author.id,
      authorName: `${author.firstName} ${author.lastName}`,
      authorAvatar: author.avatar,
      status: isPublished ? 'published' : 'draft',
      readingTime,
      views: isPublished ? randomInt(50, 5000) : 0,
      publishedAt: isPublished ? publishDate : null,
      createdAt: publishDate,
      updatedAt: randomDate(new Date(publishDate), endDate),
    });
  }

  console.log(`✅ Generated ${blogs.length} blog posts`);

  // Generate Comments
  const comments = [];
  const publishedBlogs = blogs.filter(b => b.status === 'published');

  for (let i = 0; i < 200; i++) {
    const blog = randomItem(publishedBlogs);
    const commenter = randomItem(users);
    const commentDate = randomDate(new Date(blog.publishedAt), endDate);

    comments.push({
      id: `comment-${i + 1}`,
      blogId: blog.id,
      userId: commenter.id,
      username: commenter.username,
      userAvatar: commenter.avatar,
      content: randomItem(commentTexts),
      createdAt: commentDate,
      updatedAt: commentDate,
    });
  }

  console.log(`✅ Generated ${comments.length} comments`);

  // Generate Likes
  const likes = [];
  const likeSet = new Set();

  for (let i = 0; i < 150; i++) {
    const blog = randomItem(publishedBlogs);
    const user = randomItem(users);
    const key = `${user.id}-${blog.id}`;

    if (!likeSet.has(key)) {
      likeSet.add(key);
      likes.push({
        id: `like-${likes.length + 1}`,
        userId: user.id,
        blogId: blog.id,
        createdAt: randomDate(new Date(blog.publishedAt), endDate),
      });
    }
  }

  console.log(`✅ Generated ${likes.length} likes`);

  // Generate Bookmarks
  const bookmarks = [];
  const bookmarkSet = new Set();

  for (let i = 0; i < 50; i++) {
    const blog = randomItem(publishedBlogs);
    const user = randomItem(users);
    const key = `${user.id}-${blog.id}`;

    if (!bookmarkSet.has(key)) {
      bookmarkSet.add(key);
      bookmarks.push({
        id: `bookmark-${bookmarks.length + 1}`,
        userId: user.id,
        blogId: blog.id,
        createdAt: randomDate(new Date(blog.publishedAt), endDate),
      });
    }
  }

  console.log(`✅ Generated ${bookmarks.length} bookmarks`);

  // Write to database
  const data = {
    users,
    blogs,
    comments,
    categories,
    likes,
    bookmarks,
  };

  const adapter = new JSONFile(file);
  const db = new Low(adapter, data);
  db.data = data;
  await db.write();

  console.log('\n✨ Database seeded successfully!');
  console.log(`\n📋 Summary:`);
  console.log(`   Users:      ${users.length}`);
  console.log(`   Blogs:      ${blogs.length}`);
  console.log(`   Comments:   ${comments.length}`);
  console.log(`   Categories: ${categories.length}`);
  console.log(`   Likes:      ${likes.length}`);
  console.log(`   Bookmarks:  ${bookmarks.length}`);
  console.log(`\n🔐 Admin login: admin@blogplatform.com / Password@123`);
  console.log(`👤 User login:  any user email / Password@123`);
}

seed().catch(console.error);
