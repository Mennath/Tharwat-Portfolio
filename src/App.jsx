import { useState } from 'react'
import {
  Moon, Sun, Menu, X, ArrowUpLeft, HardHat, Building2,
  Award, BriefcaseBusiness, MapPin, Mail, Phone, ExternalLink,
  CheckCircle2, ZoomIn
} from 'lucide-react'

const documents = [
  {
    src: '/images/engineering-accreditation.webp',
    title: 'شهادة الاعتماد المهني',
    subtitle: 'الهيئة السعودية للمهندسين',
    tag: 'اعتماد مهني'
  },
  {
    src: '/images/project-approval.webp',
    title: 'اعتماد مدير مشروع',
    subtitle: 'فرع خدمات المياه بالأحساء',
    tag: 'خطاب اعتماد'
  },
  {
    src: '/images/project-manager-letter.webp',
    title: 'اعتماد مدير مشروع',
    subtitle: 'مشروع محطة الضخ الرئيسية وخط الطرد',
    tag: 'خبرة مشاريع'
  },
  {
    src: '/images/national-water-project-approval.webp',
    title: 'اعتماد الطاقم الفني',
    subtitle: 'مشروع استكمال شبكات الصرف الصحي بمواقع متفرقة',
    tag: 'شركة المياه الوطنية'
  },
  {
    src: '/images/south-hofuf-project-approval.webp',
    title: 'اعتماد مدير مشروع',
    subtitle: 'شبكات الصرف الصحي بمخططات جنوب الهفوف – الجزء الثالث',
    tag: 'اعتماد مشروع'
  },
  {
    src: '/images/supervision-assignment-2025.webp',
    title: 'تكليف بمباشرة أعمال الإشراف',
    subtitle: 'مشاريع المياه والصرف الصحي بالقطاع الغربي – 2025',
    tag: 'تكليف مهني'
  }
]

function App() {
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main className={dark ? 'app dark' : 'app'}>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><HardHat size={21} /></span>
          <span>THARWAT<span className="brand-dot">.</span></span>
        </a>

        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>الرئيسية</a>
          <a href="#about" onClick={closeMenu}>نبذة عني</a>
          <a href="#experience" onClick={closeMenu}>الخبرات</a>
          <a href="#certificates" onClick={closeMenu}>الشهادات</a>
          <a href="#contact" onClick={closeMenu}>تواصل معي</a>
        </nav>

        <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="تغيير المظهر">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{dark ? 'الوضع الفاتح' : 'الوضع الداكن'}</span>
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> مهندس مدني · إدارة المشاريع</div>
          <h1>ثروت نصرالدين<br /><span>أحمد عبد الفتاح</span></h1>
          <p className="hero-lead">
            خبرة هندسية في إدارة ومتابعة مشروعات البنية التحتية،
            وشبكات الصرف الصحي ومحطات الضخ.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#certificates">استعرض الشهادات <ArrowUpLeft size={17} /></a>
            <a className="text-btn" href="#about">اعرف المزيد <span>←</span></a>
          </div>
          <div className="hero-meta">
            <div><span className="meta-icon"><Award size={17} /></span><span><b>مهندس مدني</b><small>اعتماد مهني</small></span></div>
            <div><span className="meta-icon"><Building2 size={17} /></span><span><b>إدارة المشروعات</b><small>بنية تحتية ومرافق</small></span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-backdrop" />
          <div className="visual-card">
            <div className="visual-top"><span>ENGINEERING</span><span className="visual-number">01 / 03</span></div>
            <div className="blueprint">
              <div className="blueprint-grid" />
              <Building2 size={104} strokeWidth={0.8} />
              <div className="blueprint-ring ring-one" />
              <div className="blueprint-ring ring-two" />
            </div>
            <div className="visual-bottom">
              <div><small>PROFESSIONAL FIELD</small><b>مدني · مشاريع ومرافق</b></div>
              <span className="visual-stamp"><CheckCircle2 size={20} /></span>
            </div>
          </div>
          <div className="floating-note"><span className="note-icon"><Award size={19} /></span><span><b>اعتماد مهني</b><small>الهيئة السعودية للمهندسين</small></span></div>
          <span className="hero-orbit orbit-a" />
          <span className="hero-orbit orbit-b" />
        </div>
      </section>

      <section className="stats section-wrap" aria-label="ملخص مهني">
        <div className="stat"><span>01</span><b>هندسة مدنية</b><small>التخصص الهندسي</small></div>
        <div className="stat"><span>02</span><b>إدارة مشاريع</b><small>اعتمادات موثقة</small></div>
        <div className="stat"><span>03</span><b>مشروعات مياه وصرف</b><small>مجال العمل</small></div>
        <div className="stat"><span>04</span><b>اعتماد مهني</b><small>الهيئة السعودية للمهندسين</small></div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <span className="section-kicker">01 — ABOUT</span>
          <h2>نبذة <span>عنّي</span></h2>
          <p>خلفية هندسية تجمع بين المعرفة الفنية ومتابعة تنفيذ المشروعات.</p>
        </div>
        <div className="about-grid">
          <div className="about-intro">
            <span className="quote-mark">“</span>
            <h3>تنفيذ منظم، متابعة دقيقة، واهتمام بجودة العمل.</h3>
            <p>
              ثروت نصرالدين أحمد عبد الفتاح، مهندس مدني معتمد مهنيًا لدى
              الهيئة السعودية للمهندسين. تتضمن المستندات المهنية المرفقة
              اعتمادات مرتبطة بإدارة مشروعات شبكات الصرف الصحي ومحطات الضخ.
            </p>
          </div>
          <div className="about-details">
            <div className="detail-row"><span>الاسم</span><b>ثروت نصرالدين أحمد عبد الفتاح</b></div>
            <div className="detail-row"><span>التخصص</span><b>هندسة مدنية</b></div>
            <div className="detail-row"><span>الفئة المهنية</span><b>مهندس</b></div>
            <div className="detail-row"><span>جهة الاعتماد</span><b>الهيئة السعودية للمهندسين</b></div>
            <div className="detail-row"><span>بداية العضوية</span><b dir="ltr">17 / 06 / 2015</b></div>
          </div>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap">
          <div className="section-heading">
            <span className="section-kicker">02 — EXPERIENCE</span>
            <h2>مجالات <span>الخبرة</span></h2>
            <p>مجالات ومشروعات موضحة في خطابات الاعتماد المرفقة.</p>
          </div>
          <div className="experience-grid">
            <article className="experience-card">
              <div className="card-icon"><BriefcaseBusiness size={23} /></div>
              <span className="card-index">01 / PROJECT</span>
              <h3>إدارة مشروعات شبكات الصرف الصحي</h3>
              <p>اعتماد للعمل كمدير مشروع لمشروع شبكات الصرف الصحي ومحطة الضخ بحي النايفية ومناطق متفرقة بالأحساء.</p>
              <div className="card-foot"><MapPin size={15} /> الأحساء · المملكة العربية السعودية</div>
            </article>
            <article className="experience-card featured">
              <div className="card-icon"><Building2 size={23} /></div>
              <span className="card-index">02 / PROJECT</span>
              <h3>محطة الضخ الرئيسية وخط الطرد</h3>
              <p>خطاب اعتماد بخصوص القيام بمهام مدير المشروع لمشروع محطة الضخ الرئيسية وخط الطرد بمحافظة النعيرية.</p>
              <div className="card-foot"><MapPin size={15} /> محافظة النعيرية · المملكة العربية السعودية</div>
            </article>
            <article className="experience-card">
              <div className="card-icon"><Award size={23} /></div>
              <span className="card-index">03 / ACCREDITATION</span>
              <h3>الاعتماد المهني الهندسي</h3>
              <p>عضوية مهنية بفئة مهندس، والتخصص المسجل: الهندسة المدنية، لدى الهيئة السعودية للمهندسين.</p>
              <div className="card-foot"><CheckCircle2 size={15} /> اعتماد مهني موثق</div>
            </article>
          </div>
        </div>
      </section>

      <section className="content-section section-wrap" id="certificates">
        <div className="section-heading heading-row">
          <div>
            <span className="section-kicker">03 — DOCUMENTS</span>
            <h2>الشهادات و<span>المستندات</span></h2>
            <p>المستندات الأصلية المرفقة، اضغط على أي صورة لعرضها بحجم أكبر.</p>
          </div>
          <span className="document-count">03 <small>مستندات</small></span>
        </div>
        <div className="documents-grid">
          {documents.map((doc, index) => (
            <button className="document-card" key={doc.src} onClick={() => setSelectedImage(doc)}>
              <div className="document-image">
                <img src={doc.src} alt={doc.title} />
                <span className="zoom-hint"><ZoomIn size={18} /> تكبير</span>
              </div>
              <div className="document-info">
                <div><span className="doc-tag">{doc.tag}</span><h3>{doc.title}</h3><p>{doc.subtitle}</p></div>
                <span className="doc-arrow"><ArrowUpLeft size={18} /></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div>
            <span className="section-kicker">04 — CONTACT</span>
            <h2>لنتواصل <span>معًا</span></h2>
            <p>يسعدني التواصل بخصوص فرص العمل والتعاون في المشروعات الهندسية.</p>
          </div>
          <div className="contact-note">
            <span className="contact-icon"><Mail size={21} /></span>
            <div><b>بيانات التواصل</b><small>أضف البريد الإلكتروني ورقم الهاتف هنا</small></div>
            <span className="contact-edit">قابل للتحديث</span>
          </div>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark"><HardHat size={19} /></span><span>THARWAT<span className="brand-dot">.</span></span></a>
        <p>© {new Date().getFullYear()} ثروت نصرالدين أحمد عبد الفتاح · جميع الحقوق محفوظة</p>
        <a href="#home" className="back-top">العودة للأعلى ↑</a>
      </footer>

      {selectedImage && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedImage.title} onClick={() => setSelectedImage(null)}>
          <button className="lightbox-close" onClick={() => setSelectedImage(null)} aria-label="إغلاق"><X size={24} /></button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <img src={selectedImage.src} alt={selectedImage.title} />
            <div><b>{selectedImage.title}</b><span>{selectedImage.subtitle}</span></div>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
