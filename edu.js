const ADMIN_LOGIN = 'admin';
    const ADMIN_PASS = 'admin123';

    const defaultCourses = [
      {
        id: 1, title: "CS50: Kompyuter fanlari asoslari", category: "IT",
        video: "8mAITcNt710",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
        desc: "Harvard universiteti CS50 kursi — dasturlashga kirish. C, Python, SQL va web asoslari o'rgatiladi."
      },
      {
        id: 2, title: "CS50: Python dasturlash", category: "IT",
        video: "nLRL_NcnK-4",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&q=80",
        desc: "Harvard CS50P — Python dasturlash tili bo'yicha chuqur kurs. Funksiyalar, fayllar va kutubxonalar."
      },
      {
        id: 3, title: "CS50: Veb dasturlash", category: "IT",
        video: "x5trGVMKTdY",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&q=80",
        desc: "Harvard CS50W — Django, JavaScript, React va Git yordamida zamonaviy veb ilovalar yaratish."
      },
      {
        id: 4, title: "CS50: Sun'iy intellekt", category: "IT",
        video: "5NgNicANyqM",
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
        desc: "Harvard CS50AI — Mashina o'rganish, neyron tarmoqlar va zamonaviy AI texnologiyalari asoslari."
      },
      {
        id: 5, title: "JavaScript: Noldan Professional", category: "IT",
        video: "PkZNo7MFNFg",
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&q=80",
        desc: "JavaScript dasturlash tilini noldan o'rganish. DOM, funksiyalar, ES6+ va amaliy loyihalar."
      },
      {
        id: 6, title: "Git va GitHub asoslari", category: "IT",
        video: "RGOj5yH7evk",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=400&q=80",
        desc: "Versiyalarni boshqarish tizimi Git va GitHub platformasini o'rganish. Jamoa bilan ishlash."
      },
      {
        id: 7, title: "Linux asoslari", category: "IT",
        video: "ROjZy1iba8s",
        image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400&q=80",
        desc: "Linux operatsion tizimini o'rganish. Terminal buyruqlari, fayllar va tizim boshqaruvi."
      },
      {
        id: 8, title: "SQL va Ma'lumotlar bazasi", category: "IT",
        video: "HXV3zeQKqGY",
        image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&q=80",
        desc: "SQL so'rovlari, jadvallar va ma'lumotlar bazasini boshqarish. MySQL va PostgreSQL bilan ishlash."
      },
      {
        id: 9, title: "Biznes asoslari", category: "Biznes",
        video: "iMjnLN6Jxr8",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
        desc: "Biznes yuritish, marketing va moliyaviy rejalashtirish bo'yicha amaliy kurs. Yangi tadbirkorlar uchun."
      },
      {
        id: 10, title: "Marketing: Raqamli marketing", category: "Biznes",
        video: "bixR82ve4Io",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
        desc: "SEO, SMM, Google Ads va email marketing bo'yicha to'liq kurs. Onlayn biznesingizni o'stirish uchun."
      },
      {
        id: 11, title: "Moliyaviy savodxonlik", category: "Biznes",
        video: "p7HKvqRI_Bo",
        image: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?w=400&q=80",
        desc: "Shaxsiy moliyani boshqarish, investitsiya va tejash bo'yicha amaliy bilimlar."
      },
      {
        id: 12, title: "Startap yaratish", category: "Biznes",
        video: "AnYwhat86wY",
        image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&q=80",
        desc: "Startap g'oyasini biznesga aylantirish. Biznes model, MVP va investorlar bilan ishlash."
      },
      {
        id: 13, title: "Ingliz tili: A1 dan C1 gacha", category: "Til",
        video: "sTABQHxCnRY",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
        desc: "Ingliz tilini bosqichma-bosqich o'rganish. Grammatika, so'zlashuv va tinglab tushunish mashqlari."
      },
      {
        id: 14, title: "Nemis tili asoslari", category: "Til",
        video: "tz8pzAGiNtg",
        image: "https://images.unsplash.com/photo-1467537356824-83c5f5dde721?w=400&q=80",
        desc: "Nemis tilini noldan o'rganish. Alifbo, asosiy so'z boyligini rivojlantirish va grammatika."
      },
      {
        id: 15, title: "Rus tili kursi", category: "Til",
        video: "qk_8Hy6kFN0",
        image: "https://images.unsplash.com/photo-1512236258-d9f1e5e67843?w=400&q=80",
        desc: "Rus tilini o'rganish. Kirill alifbosi, asosiy grammatika va kundalik muloqot iboralari."
      },
      {
        id: 16, title: "UI/UX Dizayn asoslari", category: "Dizayn",
        video: "c9Wg6Cb_YlU",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80",
        desc: "Figma yordamida foydalanuvchi interfeyslarini loyihalash. Ranglar, tipografiya va prototiplash."
      },
      {
        id: 17, title: "Grafik dizayn — Photoshop", category: "Dizayn",
        video: "IyR_uYsbekU",
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&q=80",
        desc: "Adobe Photoshop dasturini o'rganish. Rasmlarni tahrirlash, poster va banner yaratish."
      },
      {
        id: 18, title: "Logo dizayn asoslari", category: "Dizayn",
        video: "l-S2Y3SF3jM",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80",
        desc: "Illustrator va Figma yordamida professional logolar yaratish. Brending va vizual identitet."
      },
      {
        id: 19, title: "Fizika: Mexanika", category: "Fan",
        video: "ZM8ECpBuQYE",
        image: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&q=80",
        desc: "Fizika qonunlari, harakat va kuch. MIT OCW fizika kursi asosida tayyorlangan video darslar."
      },
      {
        id: 20, title: "Biologiya: Genetika", category: "Fan",
        video: "CBezq1fFUEA",
        image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&q=80",
        desc: "DNK, genlar va irsiyat qonunlari. Zamonaviy genetika fani va uning tibbiyotdagi ahamiyati."
      },
      {
        id: 21, title: "Kimyo asoslari", category: "Fan",
        video: "bka20Q9TN6M",
        image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&q=80",
        desc: "Kimyoviy elementlar, reaksiyalar va moddalar. Maktab va universitet kimyo kursi."
      },
      {
        id: 22, title: "Matematika: Algebra", category: "Fan",
        video: "NybHckSEQBI",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80",
        desc: "Algebra asoslari, tenglamalar va funksiyalar. Khan Academy algebra kursi o'zbek tilida."
      },
      {
        id: 23, title: "3D Web", category: "IT",
        video: "https://www.youtube.com/watch?v=ozWrlHQGuvI",
        image: "https://i.ytimg.com/vi/pCq32JWIxGk/maxresdefault.jpg",
        desc: "3D Web Development with Blender and Three.js – Create a Cozy Café Portfolio"
      }
    ];

    // Reset if stored courses count is less than default (outdated)
    const stored = JSON.parse(localStorage.getItem('eduuz_courses') || 'null');
    let courses = (stored && stored.length >= defaultCourses.length) ? stored : defaultCourses;
    let nextId = Math.max(...courses.map(c => c.id)) + 1;

    function saveCourses() {
      localStorage.setItem('eduuz_courses', JSON.stringify(courses));
    }

    function renderCourses(filter = 'all') {
      const grid = document.getElementById('coursesGrid');
      grid.innerHTML = '';
      const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);
      if (!filtered.length) {
        grid.innerHTML = '<p style="text-align:center;color:var(--subtext);grid-column:1/-1;padding:40px">Kurslar topilmadi</p>';
        return;
      }
      filtered.forEach(course => {
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => window.open('course.html?id=' + course.id, '_blank');
        card.innerHTML = `
      <img src="${course.image || 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&q=80'}" alt="${course.title}" onerror="this.src='https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&q=80'">
      <div class="card-body">
        <div class="card-category">${course.category}</div>
        <div class="card-title">${course.title}</div>
        <div class="card-desc">${course.desc}</div>
        <div class="card-meta"></div>
      </div>
    `;
        grid.appendChild(card);
      });
    }

    function filterCourses(cat, btn) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCourses(cat);
    }

    function updateNavUser() {
      const user = JSON.parse(localStorage.getItem('eduuz_user') || 'null');
      const area = document.getElementById('navUserArea');
      if (user && user.name) {
        area.innerHTML = `
          <span style="font-size:0.85rem;color:var(--subtext);padding:6px 10px;border-radius:6px;background:var(--btn-bg)">${user.name} ${user.surname}</span>
          <button onclick="logoutUser()" style="background:#ef4444;color:#fff;border:none;padding:6px 14px;border-radius:6px;font-size:0.85rem;font-weight:600;cursor:pointer;margin-left:6px;transition:background 0.2s;" onmouseover="this.style.background='#dc2626'" onmouseout="this.style.background='#ef4444'">Chiqish</button>
          <a href="#" class="admin-btn" id="adminNavBtn" onclick="openAdmin(event)" style="margin-left:6px">Admin</a>
        `;
      } else {
        area.innerHTML = '<a href="#" class="admin-btn" id="adminNavBtn" onclick="openAdmin(event)">Admin</a>';
      }
    }

    function logoutUser() {
      localStorage.removeItem('eduuz_user');
      updateNavUser();
    }

    function closeModal(id) {
      document.getElementById(id).classList.remove('open');
    }

    function toggleTheme() {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
      document.getElementById('themeBtn').textContent = isDark ? 'Tungi rejim' : 'Kunduzgi rejim';
    }

    function openAdmin(e) {
      e.preventDefault();
      if (sessionStorage.getItem('adminLoggedIn') === 'yes') {
        showAdminPanel();
      } else {
        document.getElementById('loginModal').classList.add('open');
      }
    }

    function doLogin() {
      const u = document.getElementById('loginUser').value;
      const p = document.getElementById('loginPass').value;
      if (u === ADMIN_LOGIN && p === ADMIN_PASS) {
        sessionStorage.setItem('adminLoggedIn', 'yes');
        closeModal('loginModal');
        showAdminPanel();
        document.getElementById('loginUser').value = '';
        document.getElementById('loginPass').value = '';
        document.getElementById('loginError').style.display = 'none';
      } else {
        document.getElementById('loginError').style.display = 'block';
      }
    }

    function showAdminPanel() {
      renderAdminList();
      document.getElementById('adminModal').classList.add('open');
    }

    function renderAdminList() {
      const list = document.getElementById('adminList');
      list.innerHTML = '';
      courses.forEach(c => {
        const item = document.createElement('div');
        item.className = 'admin-course-item';
        item.innerHTML = `
      <div>
        <span>${c.title}</span>
        <br><small>${c.category}</small>
      </div>
      <button class="del-btn" onclick="deleteCourse(${c.id})">O'chirish</button>
    `;
        list.appendChild(item);
      });
    }

    function addCourse() {
      const title = document.getElementById('newTitle').value.trim();
      const category = document.getElementById('newCategory').value;
      const video = document.getElementById('newVideo').value.trim();
      const image = document.getElementById('newImage').value.trim();
      const desc = document.getElementById('newDesc').value.trim();
      if (!title || !video || !desc) { alert("Iltimos, barcha majburiy maydonlarni to'ldiring!"); return; }
      courses.push({ id: nextId++, title, category, video, image, desc });
      saveCourses();
      renderAdminList();
      renderCourses('all');
      document.getElementById('newTitle').value = '';
      document.getElementById('newVideo').value = '';
      document.getElementById('newImage').value = '';
      document.getElementById('newDesc').value = '';
      alert("Kurs muvaffaqiyatli qo'shildi!");
    }

    function deleteCourse(id) {
      if (!confirm("Bu kursni o'chirishni xohlaysizmi?")) return;
      courses = courses.filter(c => c.id !== id);
      saveCourses();
      renderAdminList();
      renderCourses('all');
    }

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', function (e) {
        if (e.target === this) {
          closeModal(this.id);
        }
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        ['videoModal', 'regModal', 'loginModal', 'adminModal'].forEach(id => {
          if (document.getElementById(id).classList.contains('open')) closeModal(id);
        });
      }
    });

    updateNavUser();
    renderCourses();

    // Listen for storage changes (when user registers in another tab)
    window.addEventListener('storage', () => updateNavUser());