# 🚀 Quick Reference Card

## ⚡ Commands

```bash
# Install dependencies
npm install

# Start development (Terminal 2)
npm run dev

# Start backend API (Terminal 1)
npm run json-server db.json

# Build for production
npm run build

# Preview build
npm run preview

# Lint code
npm run lint
```

---

## 🎯 Features at a Glance

| Feature | How to Use |
|---------|-----------|
| **Add Book** | Fill form + click "Add Book" |
| **Edit Book** | Click "Edit" on card → update → "Update Book" |
| **Delete Book** | Click "Delete" → confirm in modal |
| **Search** | Type in search box (real-time) |
| **Filter** | Select genre from dropdown |
| **Combine** | Search + Filter together |

---

## 🎨 Colors

```
Blue:      #4f7cff
Red:       #ff4f6d
Green:     #00d084
Orange:    #ffa726
Dark:      #06080d
Light:     #e8eefc
```

---

## 📱 Screen Sizes

```
Mobile:    < 640px
Tablet:    640px - 1024px
Desktop:   > 1024px
```

---

## 🔧 Key Files

| File | Edit For |
|------|----------|
| `src/index.css` | Colors, animations, global styles |
| `src/styles/app.css` | Component styling, spacing |
| `src/App.jsx` | Main logic, state |
| `src/components/*` | Individual components |
| `db.json` | Test data |

---

## ✨ Animations

- **Page Load:** Staggered entrance
- **Cards:** Fade in, lift on hover
- **Form:** Fields slide in
- **Modal:** Smooth pop-in
- **Toast:** Slide up/down
- **Buttons:** Scale on click

---

## 🧪 Test URLs

```
Frontend:  http://localhost:5173
API:       http://localhost:3000
Books:     http://localhost:3000/books
```

---

## 📋 Validation Rules

```
Title:     Required, min 1 char
Author:    Required, min 1 char
Genre:     Required, min 1 char
Year:      Required, 0-3000
```

---

## 🐛 Debug Tips

- **F12** = Open Dev Tools
- **Ctrl+Shift+Del** = Clear Cache
- **Ctrl+R** = Refresh Page
- **Ctrl+Shift+R** = Hard Refresh

---

## 📊 Responsive Grid

```
Mobile   (1 col):     320px+
Tablet   (2 cols):    768px+
Desktop  (3 cols):    1024px+
```

---

## 🎯 State Structure

```javascript
{
  books: [],              // All books
  loading: boolean,       // Loading state
  saving: boolean,        // Saving state
  error: string,          // Error message
  query: string,          // Search query
  genre: string,          // Filter genre
  editingBook: null/obj,  // Editing state
  deleteTarget: null/obj, // Delete target
  toasts: [],             // Notifications
}
```

---

## 🔗 Component Tree

```
App
├── Navbar
├── BookForm
├── SearchBar
├── Filter
├── BookCard[] (Grid)
├── EmptyState (conditional)
├── Loader (conditional)
├── DeleteConfirmModal
└── ToastContainer
```

---

## 💾 API Endpoints

```
GET    /books          → Fetch all
GET    /books/:id      → Fetch one
POST   /books          → Create
PUT    /books/:id      → Update
DELETE /books/:id      → Delete
```

---

## 🎨 CSS Classes

```css
.panel          /* Container */
.card           /* Book card */
.btn            /* Button */
.input          /* Input field */
.select         /* Select dropdown */
.grid           /* Card grid */
.toolbar        /* Search/filter */
.empty          /* No results */
.alert          /* Error message */
.loader         /* Spinner */
.toast          /* Notification */
.modal          /* Dialog */
```

---

## 🌈 Button Variants

```html
<button className="btn btnPrimary">Add</button>
<button className="btn btnDanger">Delete</button>
<button className="btn btnSecondary">Cancel</button>
<button className="btn btnGhost">More</button>
```

---

## 📱 Mobile Tips

- Tap anywhere to close modals
- Swipe to scroll
- Pinch to zoom
- Double tap to select
- Hold for context menu

---

## 🚀 Deploy Steps

1. Build: `npm run build`
2. Upload `dist/` folder
3. Done!

**Recommended Hosts:**
- Vercel (best for React)
- Netlify (easy)
- GitHub Pages (free)

---

## 💡 Customization Checklist

- [ ] Change app title in Navbar.jsx
- [ ] Update primary color in index.css
- [ ] Modify gradients in app.css
- [ ] Add/remove animations
- [ ] Update book fields in db.json
- [ ] Change typography sizes
- [ ] Add custom animations

---

## 🎓 Keyboard Shortcuts

- **Tab** = Navigate
- **Enter** = Submit/Activate
- **Escape** = Close modal
- **Ctrl+F** = Browser find
- **F12** = Dev tools

---

## ✅ Launch Checklist

- [ ] Dependencies installed
- [ ] JSON Server starting correctly
- [ ] Dev server starting
- [ ] Books loading
- [ ] Add book works
- [ ] Edit works
- [ ] Delete works
- [ ] Search works
- [ ] Filter works
- [ ] Mobile looks good
- [ ] No console errors

---

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Not loading? | Start JSON Server |
| Animation stutters? | Clear cache |
| Books missing? | Check db.json |
| Form not working? | Check validation |
| Layout broken? | Check media queries |

---

**Keep this handy while developing! 📌**
