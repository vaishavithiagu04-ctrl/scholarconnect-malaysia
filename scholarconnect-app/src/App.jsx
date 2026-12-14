
import { useMemo, useState } from "react";
import "./App.css";


const opportunities = [
  {
    id: 1,
    name: "JPA Education Sponsorship",
    bmName: "Penajaan Pendidikan JPA",
    organisation: "Public Service Department (JPA)",
    bmOrganisation: "Jabatan Perkhidmatan Awam",
    sector: "Government",
    level: ["STPM", "Matriculation", "Degree"],
    type: "Government Sponsorship",
    description: "Explore education sponsorship programmes administered by JPA. Eligibility and application periods depend on the specific programme.",
    bmDescription: "Terokai program penajaan pendidikan yang dikendalikan oleh JPA. Kelayakan dan tempoh permohonan bergantung pada program tertentu.",
    requirements: ["Check the current JPA programme announcement.", "Review academic and citizenship requirements.", "Check eligible courses and institutions.", "Prepare the required documents."],
    bmRequirements: ["Semak pengumuman program JPA terkini.", "Semak syarat akademik dan kewarganegaraan.", "Semak kursus dan institusi yang layak.", "Sediakan dokumen yang diperlukan."],
    benefits: "Refer to the official programme announcement.",
    bmBenefits: "Rujuk pengumuman rasmi program.",
    deadline: "Check official announcement",
    officialUrl: "https://www.jpa.gov.my/"
  },
  {
    id: 2,
    name: "MARA Education Sponsorship",
    bmName: "Penajaan Pendidikan MARA",
    organisation: "Majlis Amanah Rakyat (MARA)",
    bmOrganisation: "Majlis Amanah Rakyat",
    sector: "Government",
    level: ["SPM", "STPM", "Diploma", "Degree", "Postgraduate"],
    type: "Education Financing",
    description: "Explore MARA education sponsorship and financing programmes. Specific eligibility depends on the programme.",
    bmDescription: "Terokai program penajaan dan pembiayaan pendidikan MARA. Kelayakan bergantung pada program tertentu.",
    requirements: ["Check programme eligibility.", "Review academic requirements.", "Check eligible institutions and courses.", "Review financing terms."],
    bmRequirements: ["Semak kelayakan program.", "Semak syarat akademik.", "Semak institusi dan kursus yang layak.", "Semak syarat pembiayaan."],
    benefits: "Depends on the selected MARA programme.",
    bmBenefits: "Bergantung pada program MARA yang dipilih.",
    deadline: "Check official announcement",
    officialUrl: "https://www.mara.gov.my/"
  },
  {
    id: 3,
    name: "PETRONAS Education Sponsorship",
    bmName: "Penajaan Pendidikan PETRONAS",
    organisation: "PETRONAS",
    bmOrganisation: "PETRONAS",
    sector: "Corporate",
    level: ["SPM", "STPM", "Matriculation", "Degree"],
    type: "Corporate Sponsorship",
    description: "Explore PETRONAS education sponsorship opportunities and check the latest application requirements.",
    bmDescription: "Terokai peluang penajaan pendidikan PETRONAS dan semak syarat permohonan terkini.",
    requirements: ["Check the latest sponsorship announcement.", "Review academic and subject requirements.", "Check eligible courses.", "Review selection requirements."],
    bmRequirements: ["Semak pengumuman penajaan terkini.", "Semak syarat akademik dan mata pelajaran.", "Semak kursus yang layak.", "Semak syarat pemilihan."],
    benefits: "Refer to the current sponsorship terms.",
    bmBenefits: "Rujuk terma penajaan semasa.",
    deadline: "Check official announcement",
    officialUrl: "https://www.petronas.com/"
  },
  {
    id: 4,
    name: "Khazanah Scholarship Programmes",
    bmName: "Program Biasiswa Khazanah",
    organisation: "Yayasan Khazanah",
    bmOrganisation: "Yayasan Khazanah",
    sector: "Foundation",
    level: ["Degree", "Postgraduate"],
    type: "Foundation Scholarship",
    description: "Explore scholarship programmes offered by Yayasan Khazanah. Check the specific programme for current eligibility.",
    bmDescription: "Terokai program biasiswa Yayasan Khazanah. Semak program tertentu untuk kelayakan terkini.",
    requirements: ["Review the selected scholarship programme.", "Check academic requirements.", "Check eligible universities and courses.", "Review application documents."],
    bmRequirements: ["Semak program biasiswa yang dipilih.", "Semak syarat akademik.", "Semak universiti dan kursus yang layak.", "Semak dokumen permohonan."],
    benefits: "Depends on the scholarship programme.",
    bmBenefits: "Bergantung pada program biasiswa.",
    deadline: "Check official announcement",
    officialUrl: "https://www.yayasankhazanah.com.my/"
  },
  {
    id: 5,
    name: "Bank Negara Malaysia Scholarships",
    bmName: "Biasiswa Bank Negara Malaysia",
    organisation: "Bank Negara Malaysia",
    bmOrganisation: "Bank Negara Malaysia",
    sector: "Corporate",
    level: ["STPM", "Matriculation", "Degree"],
    type: "Scholarship",
    description: "Explore Bank Negara Malaysia scholarship opportunities, including the Kijang Scholarship where offered.",
    bmDescription: "Terokai peluang biasiswa Bank Negara Malaysia termasuk Biasiswa Kijang apabila ditawarkan.",
    requirements: ["Check the current scholarship announcement.", "Review academic and subject criteria.", "Check eligible study programmes.", "Review selection conditions."],
    bmRequirements: ["Semak pengumuman biasiswa terkini.", "Semak kriteria akademik dan mata pelajaran.", "Semak program pengajian yang layak.", "Semak syarat pemilihan."],
    benefits: "Refer to the official scholarship terms.",
    bmBenefits: "Rujuk terma biasiswa rasmi.",
    deadline: "Check official announcement",
    officialUrl: "https://www.bnm.gov.my/"
  },
  {
    id: 6,
    name: "Yayasan Tenaga Nasional Scholarship",
    bmName: "Biasiswa Yayasan Tenaga Nasional",
    organisation: "Yayasan Tenaga Nasional",
    bmOrganisation: "Yayasan Tenaga Nasional",
    sector: "Foundation",
    level: ["STPM", "Matriculation", "Diploma", "Degree"],
    type: "Foundation Scholarship",
    description: "Explore education funding opportunities from Yayasan Tenaga Nasional and check current programme conditions.",
    bmDescription: "Terokai peluang pembiayaan pendidikan daripada Yayasan Tenaga Nasional dan semak syarat program semasa.",
    requirements: ["Check current programme availability.", "Review academic requirements.", "Check eligible courses and institutions.", "Review application conditions."],
    bmRequirements: ["Semak ketersediaan program semasa.", "Semak syarat akademik.", "Semak kursus dan institusi yang layak.", "Semak syarat permohonan."],
    benefits: "Depends on the selected programme.",
    bmBenefits: "Bergantung pada program yang dipilih.",
    deadline: "Check official announcement",
    officialUrl: "https://www.ytn.com.my/"
  },
  {
    id: 7,
    name: "Shell Malaysia Scholarship",
    bmName: "Biasiswa Shell Malaysia",
    organisation: "Shell Malaysia",
    bmOrganisation: "Shell Malaysia",
    sector: "Corporate",
    level: ["STPM", "Matriculation", "Degree"],
    type: "Corporate Scholarship",
    description: "Explore education scholarship opportunities from Shell Malaysia and check the latest application cycle.",
    bmDescription: "Terokai peluang biasiswa pendidikan Shell Malaysia dan semak kitaran permohonan terkini.",
    requirements: ["Check current scholarship availability.", "Review academic requirements.", "Check eligible disciplines.", "Review selection and application conditions."],
    bmRequirements: ["Semak ketersediaan biasiswa semasa.", "Semak syarat akademik.", "Semak bidang pengajian yang layak.", "Semak syarat pemilihan dan permohonan."],
    benefits: "Refer to the official scholarship announcement.",
    bmBenefits: "Rujuk pengumuman biasiswa rasmi.",
    deadline: "Check official announcement",
    officialUrl: "https://www.shell.com.my/"
  },
  {
    id: 8,
    name: "MMU Scholarships and Financial Aid",
    bmName: "Biasiswa dan Bantuan Kewangan MMU",
    organisation: "Multimedia University",
    bmOrganisation: "Universiti Multimedia",
    sector: "IPTS",
    level: ["SPM", "STPM", "Diploma", "Degree"],
    type: "University Scholarship",
    description: "Explore scholarships, merit awards and financial assistance offered by Multimedia University.",
    bmDescription: "Terokai biasiswa, anugerah merit dan bantuan kewangan yang ditawarkan oleh Universiti Multimedia.",
    requirements: ["Check the current intake requirements.", "Review academic qualifications.", "Check eligible programmes.", "Review scholarship renewal conditions."],
    bmRequirements: ["Semak syarat kemasukan semasa.", "Semak kelayakan akademik.", "Semak program yang layak.", "Semak syarat pembaharuan biasiswa."],
    benefits: "Depends on the award and programme.",
    bmBenefits: "Bergantung pada anugerah dan program.",
    deadline: "Check with MMU",
    officialUrl: "https://www.mmu.edu.my/"
  },
  {
    id: 9,
    name: "Public University Financial Assistance",
    bmName: "Bantuan Kewangan Universiti Awam",
    organisation: "Malaysian Public Universities",
    bmOrganisation: "Universiti Awam Malaysia",
    sector: "IPTA",
    level: ["STPM", "Matriculation", "Diploma", "Degree", "Postgraduate"],
    type: "University Financial Aid",
    description: "Explore scholarships, bursaries and student financial assistance offered directly by public universities.",
    bmDescription: "Terokai biasiswa, dermasiswa dan bantuan kewangan pelajar yang ditawarkan secara langsung oleh universiti awam.",
    requirements: ["Check the university's financial aid office.", "Review academic and household income conditions where applicable.", "Check eligible programmes.", "Prepare supporting documents."],
    bmRequirements: ["Semak pejabat bantuan kewangan universiti.", "Semak syarat akademik dan pendapatan isi rumah jika berkenaan.", "Semak program yang layak.", "Sediakan dokumen sokongan."],
    benefits: "Varies by university and assistance scheme.",
    bmBenefits: "Berbeza mengikut universiti dan skim bantuan.",
    deadline: "Check with the university",
    officialUrl: "https://www.mohe.gov.my/"
  },
  {
    id: 10,
    name: "Private University Scholarships and Bursaries",
    bmName: "Biasiswa dan Dermasiswa Universiti Swasta",
    organisation: "Malaysian Private Universities",
    bmOrganisation: "Universiti Swasta Malaysia",
    sector: "IPTS",
    level: ["SPM", "STPM", "Diploma", "Degree"],
    type: "Merit Scholarship",
    description: "Explore merit scholarships, tuition fee waivers and bursaries offered by private higher education institutions.",
    bmDescription: "Terokai biasiswa merit, pengecualian yuran pengajian dan dermasiswa daripada institusi pengajian tinggi swasta.",
    requirements: ["Check the institution's current scholarship list.", "Review academic entry requirements.", "Check eligible courses and intakes.", "Review award renewal conditions."],
    bmRequirements: ["Semak senarai biasiswa semasa institusi.", "Semak syarat kemasukan akademik.", "Semak kursus dan pengambilan yang layak.", "Semak syarat pembaharuan anugerah."],
    benefits: "May include tuition fee reductions, subject to provider terms.",
    bmBenefits: "Mungkin termasuk pengurangan yuran pengajian, tertakluk pada syarat penyedia.",
    deadline: "Check with the institution",
    officialUrl: "https://www.mohe.gov.my/"
  }
];


const translations = {
  en: {
    home: "Home",
    ipta: "IPTA Scholarships",
    ipts: "IPTS Scholarships",
    government: "Government",
    corporate: "Corporate",
    financial: "Financial Aid",
    guide: "Application Guide",
    explore: "Explore Opportunities",
    eyebrow: "YOUR EDUCATION. YOUR FUTURE.",
    title1: "Find the support.",
    title2: "Fund your future.",
    intro: "Discover scholarships, sponsorships and education financial assistance from institutions and organisations across Malaysia.",
    searchTitle: "Find opportunities that fit your future.",
    searchDescription: "Search by scholarship, organisation or funding provider.",
    searchPlaceholder: "Search scholarships or organisations...",
    allSectors: "All sectors",
    allLevels: "All education levels",
    allTypes: "All funding types",
    results: "Available listings",
    viewDetails: "View requirements",
    noResults: "No matching opportunities found.",
    details: "Scholarship details",
    eligibility: "Eligibility and requirements",
    benefits: "Financial benefits",
    deadline: "Application deadline",
    application: "Application source",
    official: "Visit official website",
    close: "Close",
    notice: "Demonstration listings only. Availability and eligibility have not been verified. Always refer to the official provider for current information.",
    sectorsTitle: "Explore by institution and provider",
    sectorsDescription: "Find opportunities from different education sectors and funding providers.",
    levelsTitle: "Opportunities for every education level",
    about: "Our purpose",
    aboutTitle: "Education opportunities, made easier to discover.",
    aboutDescription: "ScholarConnect Malaysia aims to bring scholarship and financial assistance information together in one accessible platform.",
    language: "BM",
    reset: "Reset filters"
  },
  bm: {
    home: "Laman Utama",
    ipta: "Biasiswa IPTA",
    ipts: "Biasiswa IPTS",
    government: "Kerajaan",
    corporate: "Korporat",
    financial: "Bantuan Kewangan",
    guide: "Panduan Permohonan",
    explore: "Terokai Peluang",
    eyebrow: "PENDIDIKAN ANDA. MASA DEPAN ANDA.",
    title1: "Cari sokongan.",
    title2: "Bina masa depan.",
    intro: "Temui biasiswa, penajaan dan bantuan kewangan pendidikan daripada institusi dan organisasi di seluruh Malaysia.",
    searchTitle: "Cari peluang yang sesuai untuk anda.",
    searchDescription: "Cari mengikut biasiswa, organisasi atau penyedia dana.",
    searchPlaceholder: "Cari biasiswa atau organisasi...",
    allSectors: "Semua sektor",
    allLevels: "Semua peringkat pendidikan",
    allTypes: "Semua jenis pembiayaan",
    results: "Senarai peluang",
    viewDetails: "Lihat syarat",
    noResults: "Tiada peluang yang sepadan ditemui.",
    details: "Maklumat biasiswa",
    eligibility: "Kelayakan dan syarat",
    benefits: "Manfaat kewangan",
    deadline: "Tarikh tutup permohonan",
    application: "Sumber permohonan",
    official: "Lawati laman web rasmi",
    close: "Tutup",
    notice: "Senarai demonstrasi sahaja. Ketersediaan dan kelayakan belum disahkan. Sentiasa rujuk penyedia rasmi untuk maklumat terkini.",
    sectorsTitle: "Terokai mengikut institusi dan penyedia",
    sectorsDescription: "Cari peluang daripada pelbagai sektor pendidikan dan penyedia pembiayaan.",
    levelsTitle: "Peluang untuk setiap peringkat pendidikan",
    about: "Tujuan kami",
    aboutTitle: "Peluang pendidikan lebih mudah ditemui.",
    aboutDescription: "ScholarConnect Malaysia bertujuan menghimpunkan maklumat biasiswa dan bantuan kewangan dalam satu platform yang mudah diakses.",
    language: "EN",
    reset: "Tetapkan semula"
  }
};

const educationLevels = [
  "SPM",
  "STPM",
  "Matriculation",
  "Diploma",
  "Degree",
  "Postgraduate",
  "TVET"
];

const sectors = [
  { id: "IPTA", label: "IPTA", description: "Public universities", icon: "🏛️" },
  { id: "IPTS", label: "IPTS", description: "Private universities", icon: "🎓" },
  { id: "Government", label: "Government", description: "Government sponsorships", icon: "🏢" },
  { id: "Corporate", label: "Corporate", description: "Company sponsorships", icon: "💼" },
  { id: "Foundation", label: "Foundations", description: "Grants and foundations", icon: "🤝" }
];

function App() {
  const [language, setLanguage] = useState("en");
  const [search, setSearch] = useState("");
  const [sector, setSector] = useState("All");
  const [level, setLevel] = useState("All");
  const [type, setType] = useState("All");
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState([]);
const [compareIds, setCompareIds] = useState([]);
  const [showComparison, setShowComparison] = useState(false);
  const t = translations[language];

  const filtered = useMemo(() => {
    return opportunities.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(query) ||
        item.organisation.toLowerCase().includes(query) ||
        item.sector.toLowerCase().includes(query) ||
        item.bmName.toLowerCase().includes(query) ||
        item.bmOrganisation.toLowerCase().includes(query);

      const matchesSector = sector === "All" || item.sector === sector;
      const matchesLevel = level === "All" || item.level.includes(level);
      const matchesType = type === "All" || item.type === type;

      return matchesSearch && matchesSector && matchesLevel && matchesType;
    });
  }, [search, sector, level, type]);

  const comparedScholarships = opportunities.filter((item) =>
    compareIds.includes(item.id)
  );

  function resetFilters() {
    setSearch("");
    setSector("All");
    setLevel("All");
    setType("All");
  }

 
function toggleSaved(id) {
  setSaved((previous) =>
    previous.includes(id)
      ? previous.filter((savedId) => savedId !== id)
      : [...previous, id]
  );
}

function toggleCompare(id) {
  setCompareIds((previous) => {
    if (previous.includes(id)) {
      return previous.filter((item) => item !== id);
    }

    if (previous.length >= 3) {
      alert("You can compare up to 3 scholarships.");
      return previous;
    }

    return [...previous, id];
  });
}

  function chooseSector(value) {
    setSector(value);
    document.getElementById("scholarships")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">S</span>
          <span>ScholarConnect <span className="brand-malaysia">Malaysia</span></span>
        </a>

        <nav className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="#scholarships">{t.explore}</a>
          <a href="#sectors">{t.sectorsTitle}</a>
          <a href="#about">{t.about}</a>
        </nav>

        <div className="nav-actions">
          <button className="language-button" onClick={() => setLanguage(language === "en" ? "bm" : "en")}>
            {t.language}
          </button>
          <a className="login-button" href="#scholarships">{t.explore}</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>{t.title1}<br /><span>{t.title2}</span></h1>
            <p>{t.intro}</p>
            <a href="#scholarships" className="primary-button">
              {t.explore} <span>→</span>
            </a>
            <div className="hero-note">✓ One platform. More opportunities.</div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">
              <div className="graduation-icon">🎓</div>
              <div className="visual-card card-one">
                <span>📚</span>
                <div><strong>Education</strong><small>Opportunities</small></div>
              </div>
              <div className="visual-card card-two">
                <span>🌟</span>
                <div><strong>Your Future</strong><small>Starts Here</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="organisations" id="sectors">
          <span className="eyebrow">SCHOLARSHIP DISCOVERY</span>
          <h2>{t.sectorsTitle}</h2>
          <p>{t.sectorsDescription}</p>

          <div className="sector-grid">
            {sectors.map((item) => (
              <button
                className={`sector-card ${sector === item.id ? "active" : ""}`}
                key={item.id}
                onClick={() => chooseSector(item.id)}
              >
                <span className="sector-icon">{item.icon}</span>
                <strong>{item.label}</strong>
                <small>{item.description}</small>
                <b>Explore →</b>
              </button>
            ))}
          </div>
        </section>

        <section className="search-section" id="scholarships">
          <div className="search-heading">
            <span className="eyebrow">DISCOVER OPPORTUNITIES</span>
            <h2>{t.searchTitle}</h2>
            <p>{t.searchDescription}</p>
          </div>

          <div className="search-controls">
            <div className="search-input">
              <span>⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.searchPlaceholder}
              />
            </div>

            <select value={sector} onChange={(event) => setSector(event.target.value)}>
              <option value="All">{t.allSectors}</option>
              <option value="IPTA">IPTA</option>
              <option value="IPTS">IPTS</option>
              <option value="Government">{t.government}</option>
              <option value="Corporate">{t.corporate}</option>
              <option value="Foundation">Foundations</option>
            </select>

            <select value={level} onChange={(event) => setLevel(event.target.value)}>
              <option value="All">{t.allLevels}</option>
              {educationLevels.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>

            <button onClick={resetFilters}>{t.reset}</button>
          </div>

          <div className="results-heading">
            <h3>{t.results}</h3>
            <span>{filtered.length} listings</span>
          </div>


<div className="scholarship-grid">
  {filtered.map((item) => (
    <article className="scholarship-card" key={item.id}>
      <div className="card-top">
        <span className="category-tag">{item.sector}</span>
        <button
          className={`save-button ${saved.includes(item.id) ? "is-saved" : ""}`}
          onClick={() => toggleSaved(item.id)}
          aria-label="Save scholarship"
        >
          {saved.includes(item.id) ? "♥" : "♡"}
        </button>
      </div>

      <h3>{language === "en" ? item.name : item.bmName}</h3>

      <p className="organisation">
        {language === "en" ? item.organisation : item.bmOrganisation}
      </p>

      <p className="description">
        {language === "en" ? item.description : item.bmDescription}
      </p>

      <div className="card-details">
        <span>🎓 {item.level.join(", ")}</span>
        <span>📋 {item.type}</span>
      </div>

      <div className="card-footer">
        <span>{item.deadline}</span>

        <div className="card-actions">
          <button
            className={`compare-select ${
              compareIds.includes(item.id) ? "selected" : ""
            }`}
            onClick={() => toggleCompare(item.id)}
          >
            {compareIds.includes(item.id) ? "✓ Selected" : "+ Compare"}
          </button>

          <button
            className="details-button"
            onClick={() => setSelected(item)}
          >
            {t.viewDetails} →
          </button>
        </div>
      </div>
    </article>
  ))}
</div>

{compareIds.length > 0 && (
  <div className="compare-toolbar">
    <span>
      {language === "en"
        ? `${compareIds.length} scholarship(s) selected`
        : `${compareIds.length} biasiswa dipilih`}
    </span>

    <div className="compare-toolbar-actions">
      {compareIds.length >= 2 ? (
        <button
          className="compare-result-button"
          onClick={() => setShowComparison(!showComparison)}
        >
          {showComparison
            ? (language === "en" ? "Hide comparison" : "Sembunyikan perbandingan")
            : (language === "en" ? "Compare selected" : "Bandingkan pilihan")}
        </button>
      ) : (
        <span className="compare-hint">
          {language === "en"
            ? "Select at least one more scholarship to compare."
            : "Pilih sekurang-kurangnya satu lagi biasiswa untuk dibandingkan."}
        </span>
      )}

      <button
        className="compare-clear-button"
        onClick={() => {
          setCompareIds([]);
          setShowComparison(false);
        }}
      >
        {language === "en" ? "Clear" : "Kosongkan"}
      </button>
    </div>
  </div>
)}

{showComparison && comparedScholarships.length >= 2 && (
  <div className="comparison-panel">
    <div className="comparison-heading">
      <div>
        <h3>{language === "en" ? "Scholarship comparison" : "Perbandingan biasiswa"}</h3>
        <p>
          {language === "en"
            ? "Compare the selected demonstration listings side by side."
            : "Bandingkan senarai demonstrasi yang dipilih secara bersebelahan."}
        </p>
      </div>
      <button
        className="comparison-close"
        onClick={() => setShowComparison(false)}
      >
        {language === "en" ? "Close" : "Tutup"} ×
      </button>
    </div>

    <div className="comparison-table-wrap">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>{language === "en" ? "Details" : "Butiran"}</th>
            {comparedScholarships.map((item) => (
              <th key={item.id}>
                {language === "en" ? item.name : item.bmName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>{language === "en" ? "Organisation" : "Organisasi"}</th>
            {comparedScholarships.map((item) => (
              <td key={item.id}>
                {language === "en" ? item.organisation : item.bmOrganisation}
              </td>
            ))}
          </tr>
          <tr>
            <th>{language === "en" ? "Sector" : "Sektor"}</th>
            {comparedScholarships.map((item) => <td key={item.id}>{item.sector}</td>)}
          </tr>
          <tr>
            <th>{language === "en" ? "Education level" : "Peringkat pendidikan"}</th>
            {comparedScholarships.map((item) => (
              <td key={item.id}>{item.level.join(", ")}</td>
            ))}
          </tr>
          <tr>
            <th>{language === "en" ? "Funding type" : "Jenis pembiayaan"}</th>
            {comparedScholarships.map((item) => <td key={item.id}>{item.type}</td>)}
          </tr>
          <tr>
            <th>{language === "en" ? "Eligibility" : "Kelayakan"}</th>
            {comparedScholarships.map((item) => (
              <td key={item.id}>
                <ul>
                  {(language === "en" ? item.requirements : item.bmRequirements).map((requirement, index) => (
                    <li key={index}>{requirement}</li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>
          <tr>
            <th>{language === "en" ? "Benefits" : "Manfaat"}</th>
            {comparedScholarships.map((item) => (
              <td key={item.id}>
                {language === "en" ? item.benefits : item.bmBenefits}
              </td>
            ))}
          </tr>
          <tr>
            <th>{language === "en" ? "Deadline" : "Tarikh tutup"}</th>
            {comparedScholarships.map((item) => <td key={item.id}>{item.deadline}</td>)}
          </tr>
        </tbody>
      </table>
    </div>

    <p className="disclaimer">{t.notice}</p>
  </div>
)}

{filtered.length === 0 && (
  <div className="empty-state">
    <h3>{t.noResults}</h3>
    <button onClick={resetFilters}>{t.reset}</button>
  </div>
)}

        </section>

        <section className="levels-section">
          <div className="section-heading">
            <span className="eyebrow">FOR EVERY LEARNER</span>
            <h2>{t.levelsTitle}</h2>
          </div>

          <div className="level-grid">
            {educationLevels.map((item, index) => (
              <button
                className="level-card"
                key={item}
                onClick={() => {
                  setLevel(item);
                  document.getElementById("scholarships")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item}</h3>
                <p>Explore education funding opportunities.</p>
                <b>Explore →</b>
              </button>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="eyebrow">{t.about}</span>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutDescription}</p>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">S</span>
          ScholarConnect Malaysia
        </a>
        <p>Making education opportunities easier to find.</p>
        <small>© 2026 ScholarConnect Malaysia · Independent student project.</small>
      </footer>

{selected && (
  <div className="modal-backdrop">
    <section className="scholarship-modal">
      <button className="modal-close" onClick={() => setSelected(null)}>×</button>

      <span className="category-tag">{selected.sector}</span>
      <h2>{language === "en" ? selected.name : selected.bmName}</h2>

      <p className="organisation">
        {language === "en" ? selected.organisation : selected.bmOrganisation}
      </p>

      <h3>{t.eligibility}</h3>
      <ul>
        {(language === "en" ? selected.requirements : selected.bmRequirements).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3>{t.benefits}</h3>
      <p>{language === "en" ? selected.benefits : selected.bmBenefits}</p>

      <h3>{t.deadline}</h3>
      <p>{selected.deadline}</p>

      <h3>{t.application}</h3>
      <button
        type="button"
        className="primary-button"
        onClick={() => window.open(selected.officialUrl, "_blank", "noopener,noreferrer")}
      >
        {t.official} ↗
      </button>

      <p className="disclaimer">{t.notice}</p>

      <button className="modal-close-button" onClick={() => setSelected(null)}>
        {t.close}
      </button>
    </section>
  </div>
)}
    </div>
  );
}

export default App;
