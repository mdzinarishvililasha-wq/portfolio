# ლაშა მძინარიშვილი — პერსონალური პორტფოლიო (React & React Router)

ეს პროექტი აგებულია **React**-ზე, იყენებს **React Router**-ს მრავალგვერდიანი SPA ნავიგაციისთვის და მომხმარებლების სია იტვირთება საკუთარი **Express ბექიდან** **axios**-ის საშუალებით.

> `/users` გვერდისთვის ჯერ გაუშვით ბექის პროექტი (`http://localhost:5000`): `npm install`, შემდეგ `npm start`.
> სხვა მისამართისთვის შექმენით `.env.local` ფაილი: `VITE_API_URL=...`

---

## 🚀 ახალი ფუნქციონალი (Assignment Update)

1. **React Router v6 (`react-router` & `react-router-dom`)**:
   - სრული SPA ნავიგაცია გვერდის გადატვირთვის (page reload) გარეშე.
   - მთავარი გვერდი (`/`): პორტფოლიოს ყველა არსებული სექცია (Hero, About, Skills, Projects, Education, Goals, Contact).
   - ახალი დამოუკიდებელი გვერდი (`/users`): მომხმარებელთა კატალოგი.
   - ჰეშ-სქროლინგი: ნებისმიერი გვერდიდან მთავარი გვერდის სექციებზე პირდაპირი გადასვლა (მაგ. `/#about`, `/#skills`).

2. **საკუთარი REST API (`/users`)**:
   - მონაცემების დინამიური ამოღება `axios`-ით: `http://localhost:5000/users` (CORS ნებადართულია ბექის მხარეს).
   - თითოეული მომხმარებლის დეტალური ბარათი:
     - სახელი, `@username`, უნიკალური ID.
     - კომპანიის დასახელება და სლოგანი (`catchPhrase`).
     - საკონტაქტო ინფორმაცია: ელ-ფოსტა (`mailto:`), ტელეფონი (`tel:`), ვებ-საიტი (`target="_blank"`), მისამართი (ქალაქი/ქუჩა).
     - უნიკალური ავატარის გრადიენტი ინიციალებითა და სტატუსის ინდიკატორით.
   - **Loading State**: Shimmer ანიმაციური ჩონჩხის (skeleton) ბარათები ჩატვირთვის დროს.
   - **Error State**: ერორის ბანერი ხელახალი ცდის (Retry) ღილაკით.

3. **ცოცხალი ძებნა (Real-Time Search Bar)**:
   - ფილტრაცია კრეფის პარალელურად (as-you-type).
   - ეძებს: სახელში, მომხმარებლის სახელში (`@username`), ელ-ფოსტაში, კომპანიასა და ქალაქში.
   - რეგისტრისგან დამოუკიდებელი (Case-insensitive).
   - ძებნის გასუფთავების („X“) ღილაკი.
   - შედეგების ცოცხალი მრიცხველი (მაგ. `ნაჩვენებია: 4 / 10`).
   - სწრაფი ფილტრის ღილაკები (Quick Search Chips).
   - **Empty State**: სპეციალური შეტყობინება და გასუფთავების ღილაკი, როცა შედეგი ვერ მოიძებნება.

4. **ვიზუალური განახლება (Modern Visual Upgrades)**:
   - ჰაეროვანი ფონის ამბიენტური გრადიენტები.
   - თანამედროვე ბარათების ჰოვერ-ეფექტები (ლიფტი, ჩრდილების სიღრმე, ბორდერის ტრანზიცია).
   - სუფთა ტიპოგრაფია, ფერთა ბალანსი და სრული რესპონსიულობა (Desktop, Tablet, Mobile).

---

## 📁 პროექტის სტრუქტურა

```
src/
├── components/
│   ├── common/
│   │   ├── BentoCard.jsx          # Bento ბარათი
│   │   ├── GoalCard.jsx           # მიზნის ბარათი
│   │   ├── MetricCard.jsx         # მეტრიკის ბარათი
│   │   ├── ProjectCard.jsx        # პროექტის ბარათი
│   │   ├── SectionHeader.jsx      # სექციის სათაური
│   │   ├── SkillCard.jsx          # უნარების ბარათი
│   │   ├── TimelineItem.jsx       # განათლების თაიმლაინი
│   │   ├── UserCard.jsx           # მომხმარებლის ბარათი (JSONPlaceholder)
│   │   └── UserSkeletonCard.jsx   # ჩატვირთვის ჩონჩხი (Skeleton)
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   ├── Goals.jsx
│   ├── Hero.jsx
│   ├── MobileDrawer.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── pages/
│   ├── HomePage.jsx               # მთავარი გვერდი
│   └── UsersPage.jsx              # მომხმარებლების გვერდი (API + Search)
├── data/
│   └── portfolioData.js           # მონაცემები & ნავიგაცია
├── App.jsx                        # მარშრუტიზაცია (Routes / Route)
└── main.jsx                       # BrowserRouter ჩამტვირთავი
```

---

## 💻 გაშვების ინსტრუქცია

```bash
# დეველოპმენტ სერვერის გაშვება
npm run dev

# საიტის აწყობა (Build)
npm run build

# აწყობილი პროექტის შემოწმება
npm run preview
```
