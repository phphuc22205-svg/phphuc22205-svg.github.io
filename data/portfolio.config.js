/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — SINGLE SOURCE OF TRUTH (VI / EN)
 * ============================================================================
 * Bạn chỉ cần chỉnh sửa DUY NHẤT file này để thay toàn bộ thông tin cá nhân,
 * dự án, dịch vụ/index, giới thiệu, ảnh, email và mạng xã hội trên website.
 *
 * Mẹo nhanh:
 * - Đổi ngôn ngữ mặc định: `settings.defaultLang` ("vi" hoặc "en")
 * - Đổi giao diện mặc định: `settings.defaultTheme` ("dark" hoặc "light")
 * - Đổi cửa sổ mở sẵn khi vào Desktop: `settings.defaultOpenWindow`
 *   ("work" | "index" | "about" | "contact" | null)
 * - Thêm ảnh thật cho dự án hoặc chân dung: điền đường dẫn (ví dụ "images/p1.jpg")
 *   vào trường `image` hoặc `portraitImage`. Nếu để rỗng "", web tự hiển thị
 *   đồ họa editorial đồng bộ.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  settings: {
    defaultLang: "en",
    defaultTheme: "light",
    defaultSwag: true, // Bật film grain & custom cursor trên desktop
    defaultOpenWindow: "about", // "work" | "index" | "about" | "contact" | null
    showDesktopEmblem: true, // Mascot tối giản dõi mắt theo chuột giữa nền lưới
    persistPreferences: false, // false: luôn mở theo ngôn ngữ & theme mặc định; true: ghi nhớ lựa chọn qua localStorage
  },

  meta: {
    siteTitle: {
      vi: "Phạm Hồng Phúc — Portfolio",
      en: "Pham Hong Phuc — Portfolio",
    },
    description: {
      vi: "Portfolio của Phạm Hồng Phúc — Dựng Video Quảng Cáo, Motion Graphics & Phân Tích Dữ Liệu Marketing.",
      en: "Portfolio of Pham Hong Phuc — Short-Form Ad Video, Motion Graphics & Marketing Data Analytics.",
    },
  },

  profile: {
    user: "PHAM HONG PHUC",
    monogram: "PHP",
    role: {
      vi: "VIDEO, MOTION & MARKETING ANALYTICS",
      en: "VIDEO, MOTION & MARKETING ANALYTICS",
    },
    location: {
      vi: "TP. HỒ CHÍ MINH, VN",
      en: "HO CHI MINH CITY, VN",
    },
    inboxStatus: {
      vi: "ĐANG NHẬN DỰ ÁN",
      en: "OPEN",
    },
    email: "Phphuc22205@gmail.com",
    phone: "0337870976",
    cvUrl: "", // Đường dẫn file CV (vd: "assets/cv/Pham-Hong-Phuc-CV.pdf")
    availabilityNote: {
      vi: "Phản hồi trong vòng 24 giờ.",
      en: "Reply within 24h.",
    },
    responseTime: {
      vi: "< 24 GIỜ",
      en: "< 24 HOURS",
    },
    formEndpoint: "", // Tùy chọn: dán URL Formspree (vd: https://formspree.io/f/xxxxxx). Để rỗng sẽ mở ứng dụng email mặc định.
  },

  socials: [
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/phamphuc05" },
    { id: "kaggle", label: "Kaggle", url: "https://www.kaggle.com/phamhongphuc205" },
  ],

  windows: {
    work: {
      id: "work",
      folderLabel: { vi: "DỰ ÁN", en: "WORK" },
      windowTitle: { vi: "Dự án", en: "Work" },
      folderTone: "blue",
      defaultPos: { x: 64, y: 68 },
      defaultSize: { w: 920, h: 650 },
    },
    index: {
      id: "index",
      folderLabel: { vi: "CHUYÊN MÔN", en: "INDEX" },
      windowTitle: { vi: "Chuyên môn & Dịch vụ", en: "Index & Services" },
      folderTone: "blue",
      defaultPos: { x: 112, y: 88 },
      defaultSize: { w: 940, h: 660 },
    },
    about: {
      id: "about",
      folderLabel: { vi: "GIỚI THIỆU", en: "ABOUT" },
      windowTitle: { vi: "Giới thiệu", en: "About" },
      folderTone: "blue",
      defaultPos: { x: 158, y: 74 },
      defaultSize: { w: 880, h: 640 },
    },
    contact: {
      id: "contact",
      folderLabel: { vi: "LIÊN HỆ", en: "CONTACT" },
      windowTitle: { vi: "Liên hệ", en: "Contact" },
      folderTone: "blue",
      defaultPos: { x: 210, y: 96 },
      defaultSize: { w: 740, h: 600 },
    },
  },

  // ==========================================================================
  // 1. WORK / PROJECTS WINDOW
  // ==========================================================================
  work: {
    heroTitle: {
      vi: "DỰ ÁN VIDEO",
      en: "SELECTED\nVIDEO WORK",
    },
    heroLead: {
      vi: "Tuyển tập các video quảng cáo hiệu suất cho Seoul Center cùng chuỗi dự án Motion & AI — mỗi thẻ đều đi kèm chỉ số chạy thật và trình phát 1080p xem trực tiếp.",
      en: "A curated archive of performance ad creatives for Seoul Center alongside Motion & AI commercial reels — each case pairs verified ad metrics with instant 1080p playback.",
    },
    filterLabel: { vi: "DANH MỤC", en: "FILTER" },
    allFilterLabel: { vi: "Tất cả", en: "All" },
    categories: [
      { id: "roas", label: { vi: "High ROAS", en: "High ROAS" } },
      { id: "scale", label: { vi: "Scale & Lead", en: "Winning Scale" } },
      { id: "efficiency", label: { vi: "Tối ưu CPL", en: "CPL Efficiency" } },
      { id: "motion", label: { vi: "AI & Motion", en: "AI & Motion" } },
      { id: "shortform", label: { vi: "Short-Form", en: "Short-Form" } },
    ],
    projects: [
      {
        id: "motion-ai-commercial-reels",
        client: "MOTION & AI REEL",
        year: "2026",
        category: "motion",
        title: {
          vi: "Showreel Motion Graphics, Kinetic Typography & AI Commercial Clips",
          en: "Motion Graphics, Kinetic Typography & AI Commercial Clips Reel",
        },
        summary: {
          vi: "Bộ sưu tập 4 sản phẩm AI Visual, Motion Design và Kinetic Typography (từ concept AI 2K, teaser collage, quảng cáo đồ uống 30s đến motion reel tối giản).",
          en: "Four standalone AI Visual, Motion Design, and Kinetic Typography pieces spanning a 2K AI concept, collage launch teaser, 30s beverage motion ad, and minimalist reel.",
        },
        image: "assets/thumbnails/motion-vca1026uk4u52.jpg",
        coverPosition: "50% 50%",
        coverVariant: "aurora-grid",
        coverCode: "MOTION // AI",
        videos: [
          {
            src: "assets/videos/motion-vca1026uk4u52.mp4",
            poster: "assets/thumbnails/motion-vca1026uk4u52.jpg",
            driveId: "1Ty4P2KVmBX8rcTaOZjCMRVGYENwXE-oU",
            aspect: "1920 / 1080",
            orientation: "landscape",
            duration: "2:23",
            quality: "1080P",
            label: { vi: "VCA1026UK4U52 · AI Visual Concept (2K -> 1080P)", en: "VCA1026UK4U52 · AI Visual Concept (1080P)" },
          },
          {
            src: "assets/videos/motion-kaye-launch.mp4",
            poster: "assets/thumbnails/motion-kaye-launch.jpg",
            driveId: "1jZT39VF2wFeSh6LUpyM_aqK2XRbSO35p",
            aspect: "1920 / 1080",
            orientation: "landscape",
            duration: "0:10",
            quality: "1080P",
            label: { vi: "Kaye Creatives · Launch Collage (10s)", en: "Kaye Creatives · Launch Collage (10s)" },
          },
          {
            src: "assets/videos/motion-negroni.mp4",
            poster: "assets/thumbnails/motion-negroni.jpg",
            driveId: "1mgkKJm0uH8jrGUQPGnOKlYkn5-W9dAFW",
            aspect: "1080 / 1080",
            orientation: "square",
            duration: "0:30",
            quality: "1080P",
            label: { vi: "Negroni · A Cocktail in 30 Seconds", en: "Negroni · A Cocktail in 30 Seconds" },
          },
          {
            src: "assets/videos/motion-one-dot.mp4",
            poster: "assets/thumbnails/motion-one-dot.jpg",
            driveId: "1-wOAQFFP8M7qlKuYSK3bhhj8gIL-KtRC",
            aspect: "1920 / 1080",
            orientation: "landscape",
            duration: "0:15",
            quality: "1080P",
            label: { vi: "One Dot · Minimalist Motion Reel", en: "One Dot · Minimalist Motion Reel" },
          },
        ],
        metrics: [],
        challenge: {
          vi: "Bên cạnh năng lực dựng quảng cáo hiệu suất theo KPI, cần chứng minh ngôn ngữ thẩm mỹ đa dạng từ đồ họa phẳng tối giản, cắt dán tạp chí, kinetic typography cho đến tạo hình AI hiện đại.",
          en: "Beyond KPI-driven performance ads, demonstrating stylistic range across minimalist 2D motion, editorial paper collage, kinetic typography, and modern AI visual workflows.",
        },
        solution: {
          vi: "Sản xuất loạt clip khai thác chuyển động sạch sẽ, nhịp cắt dứt khoát theo âm thanh và màu sắc giàu cá tính, sẵn sàng ứng dụng cho chiến dịch ra mắt thương hiệu và nội dung mạng xã hội.",
          en: "Produced four crisp motion and AI studies built around rhythmic sound-synced cuts, bold graphic direction, and high-resolution 2K mastering ready for brand launches.",
        },
        deliverables: {
          vi: ["2D Motion Graphics", "Kinetic Typography", "AI Video Generation", "Short-Form Commercials"],
          en: ["2D Motion Graphics", "Kinetic Typography", "AI Video Generation", "Short-Form Commercials"],
        },
        liveUrl: "https://drive.google.com/file/d/1Ty4P2KVmBX8rcTaOZjCMRVGYENwXE-oU/view",
      },
      {
        id: "seoul-center-3d-motion-hooks",
        client: "SEOUL CENTER CLINIC",
        year: "2026",
        category: "motion",
        title: {
          vi: "Chuỗi Video AI & Motion Graphic — Chiến Dịch Da Liễu",
          en: "AI & Motion Graphic Ad Collection — Dermatology Campaigns",
        },
        summary: {
          vi: "Tuyển tập 6 video quảng cáo kết hợp hình ảnh AI trực quan, đồ họa chuyển động và nhịp cắt tốc độ cao cho các chiến dịch trị nám & trị mụn (gồm nhiều mã đạt ROAS cao).",
          en: "A 6-video performance collection combining AI visual explainers, punchy motion graphics, and fast-paced transitions across melasma and acne campaigns — including curated High-ROAS cuts.",
        },
        image: "assets/thumbnails/vca09263cd8fk.jpg",
        coverAspect: "4 / 5",
        coverPosition: "50% 50%",
        coverVariant: "matrix-dots",
        coverCode: "AI // MOTION",
        videos: [
          {
            src: "assets/videos/vca09263cd8fk.mp4",
            poster: "assets/thumbnails/vca09263cd8fk.jpg",
            driveId: "1bGhBCik6a51Nr8j2iTwLXCUFxHmfYKce",
            aspect: "1080 / 1350",
            orientation: "portrait",
            duration: "0:35",
            quality: "1080P",
            label: { vi: "VCA09263CD8FK · Moody Lighting Close-Up (Roas cao)", en: "VCA09263CD8FK · Moody Lighting Close-Up" },
          },
          {
            src: "assets/videos/vca0926gho2os.mp4",
            poster: "assets/thumbnails/vca0926gho2os.jpg",
            driveId: "1lCugwnKHNoKSWUuepQJrIyhfJRVH78bR",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:50",
            quality: "1080P",
            label: { vi: "VCA0926GHO2OS · AI Visual Nám · 14 Leads (Roas cao)", en: "VCA0926GHO2OS · AI Visual Melasma · 14 Leads" },
          },
          {
            src: "assets/videos/vca0926tnz5gm.mp4",
            poster: "assets/thumbnails/vca0926tnz5gm.jpg",
            driveId: "1hUwM-YuFXK3993JBdCVyG5uF2NC952Zo",
            aspect: "1080 / 1350",
            orientation: "portrait",
            duration: "0:36",
            quality: "1080P",
            label: { vi: "VCA0926TNZ5GM · AI Giải phẫu lớp da", en: "VCA0926TNZ5GM · AI Skin Layers Visual" },
          },
          {
            src: "assets/videos/vca0826oeqxkd.mp4",
            poster: "assets/thumbnails/vca0826oeqxkd.jpg",
            driveId: "1LB5JFZghKPDSbk7HGC2dgB-BUDkFcrJL",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:52",
            quality: "1080P",
            label: { vi: "VCA0826OEQXKD · Motion Comic Starburst (10.5M)", en: "VCA0826OEQXKD · Comic Starburst Motion (10.5M)" },
          },
          {
            src: "assets/videos/vca09264qds56.mp4",
            poster: "assets/thumbnails/vca09264qds56.jpg",
            driveId: "1ceaJ-LovoazhLIe9yGZ_IZHCKu_p-36h",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:50",
            quality: "1080P",
            label: { vi: "VCA09264QDS56 · Presenter Motion Blur (Roas cao)", en: "VCA09264QDS56 · Presenter Motion Blur" },
          },
          {
            src: "assets/videos/vca1026b22am1.mp4",
            poster: "assets/thumbnails/vca1026b22am1.jpg",
            driveId: "12UvHJYa75QMgqPzwHgC8Af7mG-bFMDUN",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:48",
            quality: "1080P",
            label: { vi: "VCA1026B22AM1 · Flash Transition Trị Mụn (Roas cao)", en: "VCA1026B22AM1 · Acne Flash Transition" },
          },
        ],
        metrics: [],
        challenge: {
          vi: "Các khái niệm da liễu chuyên sâu như nám mảng, nám chân sâu hay cơ chế trị mụn rất khó truyền đạt nhanh trong 15–30 giây nếu chỉ quay hình thông thường.",
          en: "Clinical dermatology concepts like epidermal vs. deep dermal melasma or acne mechanisms are hard to communicate in 15–30 seconds with raw footage alone.",
        },
        solution: {
          vi: "Trực quan hóa cơ chế bệnh lý bằng hình ảnh AI khuôn mặt, sơ đồ lớp da trực quan, hiệu ứng nổ comic starburst, motion blur và cắt dựng nhịp nhanh xuyên suốt các phễu NAMDL, NAM+ và MUNDL.",
          en: "Visualized skin mechanics through AI-generated facial visuals, layered anatomy callouts, comic starburst openers, and flash transitions across NAMDL, NAM+, and MUNDL funnels.",
        },
        deliverables: {
          vi: ["AI Visual Hooks", "Đồ họa giải phẫu da", "Motion Graphics & Transitions", "Multi-Funnel Ad Cuts"],
          en: ["AI Visual Hooks", "Skin Anatomy Explainers", "Motion Graphics & Transitions", "Multi-Funnel Ad Cuts"],
        },
        liveUrl: "https://drive.google.com/file/d/1bGhBCik6a51Nr8j2iTwLXCUFxHmfYKce/view",
      },
      {
        id: "gattouz-podcast-clip",
        client: "GATTOUZ",
        year: "2026",
        category: "shortform",
        title: {
          vi: "Gattouz — Short-Form Podcast Clip",
          en: "Gattouz — Short-Form Podcast Clip",
        },
        summary: {
          vi: "Gattouz0 là nhà sáng tạo nội dung người lớn, người mẫu thể hình và nhân vật mạng xã hội nổi tiếng mang hai dòng máu Tunisia và Bồ Đào Nha.",
          en: "Gattouz0 is a well-known adult content creator, fitness model, and social media personality of Tunisian and Portuguese descent.",
        },
        image: "assets/thumbnails/gattouz-ask-a-man-out.jpg",
        coverAspect: "2 / 3",
        coverPosition: "50% 50%",
        coverVariant: "signal-waves",
        coverCode: "GATTOUZ // 9:16",
        videos: [
          {
            src: "assets/videos/gattouz-ask-a-man-out.mp4",
            poster: "assets/thumbnails/gattouz-ask-a-man-out.jpg",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:44",
            quality: "1080P",
            label: {
              vi: "Gattouz · Podcast Short-Form Cut (9:16)",
              en: "Gattouz · Podcast Short-Form Cut (9:16)",
            },
          },
        ],
        metrics: [],
        challenge: {
          vi: "Chuyển đổi đoạn đối thoại podcast ngang sang định dạng dọc 9:16 giữ nhịp trao đổi tự nhiên và dễ theo dõi trên điện thoại.",
          en: "Adapt a horizontal podcast exchange into a vertical 9:16 cut that keeps conversational pacing tight and mobile-friendly.",
        },
        solution: {
          vi: "Cắt chuyển linh hoạt giữa góc cận biểu cảm của Gattouz và khung split-screen 2 góc máy, kết hợp phụ đề đồng bộ từng từ và cân bằng âm thanh.",
          en: "Alternated cleanly between close-ups of Gattouz and a 2-cam split-screen layout, paired with word-level subtitles and balanced loudness.",
        },
        deliverables: {
          vi: ["Short-Form Podcast Edit", "Split-Screen 2 Góc Máy", "Phụ Đề Động Theo Từng Từ"],
          en: ["Short-Form Podcast Edit", "2-Cam Split-Screen", "Word-Synced Subtitles"],
        },
      },
      {
        id: "bod0826ab1brw-roas-star",
        client: "SEOUL CENTER CLINIC",
        year: "2026",
        category: "roas",
        title: {
          vi: "BOD0826AB1BRW — Video Tư Vấn Nám Đạt Đỉnh ROAS 12.84x",
          en: "BOD0826AB1BRW — Melasma Consultation Video Reaching 12.84x ROAS",
        },
        summary: {
          vi: "Creative phễu Nám Da Liễu (NAMDL) ghi nhận tỷ suất hoàn vốn khách hàng mới cao nhất toàn bảng: chuyển hóa 9.5 triệu chi phí vòng đời thành 122.5 triệu doanh thu.",
          en: "Dermatology melasma funnel (NAMDL) creative delivering the highest new-customer ROAS on record: turning 9.5M VND lifetime spend into 122.5M VND in new-client revenue.",
        },
        image: "assets/thumbnails/bod0826ab1brw-main.jpg",
        coverAspect: "2 / 3",
        coverPosition: "50% 12%",
        coverVariant: "aurora-grid",
        coverCode: "BOD0826AB1BRW",
        videos: [
          {
            src: "assets/videos/bod0826ab1brw-main.mp4",
            poster: "assets/thumbnails/bod0826ab1brw-main.jpg",
            driveId: "1emdmwvLnBgZXirF6boFtFohdoJZo573Z",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:54",
            quality: "1080P",
            label: { vi: "BOD0826AB1BRW · Bản chính (Full CTA)", en: "BOD0826AB1BRW · Main Cut (Full CTA)" },
          },
          {
            src: "assets/videos/bod0826ab1brw-kcta.mp4",
            poster: "assets/thumbnails/bod0826ab1brw-kcta.jpg",
            driveId: "1fJQJ-93INMXKEO3jzO4LtZBq6I0QEOo2",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:44",
            quality: "1080P",
            label: { vi: "BOD0826AB1BRW_KCTA · Bản không CTA", en: "BOD0826AB1BRW_KCTA · No-CTA Cut" },
          },
        ],
        metrics: [
          { value: "12x", label: { vi: "ROAS", en: "ROAS" } },
          { value: "122.5M", label: { vi: "Doanh thu KM (VNĐ)", en: "New revenue (VND)" } },
        ],
        challenge: {
          vi: "Phễu trị nám da liễu có giá trị đơn hàng cao đòi hỏi độ tin cậy lớn trước khi khách để lại số. Nhiều video quảng cáo thông thường kéo được tương tác nhưng tỷ lệ chốt doanh thu thực rất thấp.",
          en: "High-ticket dermatology melasma treatments require strong clinical credibility before prospects convert. Generic ad cuts often attract clicks without translating into real clinic revenue.",
        },
        solution: {
          vi: "Dựng nhịp đối thoại tự nhiên giữa hai nhân vật ngay trước không gian Seoul Center Clinic, giữ bố cục sạch sẽ, nhấn thẳng vào niềm tin chuyên môn và xuất đồng thời 2 phiên bản Full CTA & _KCTA để đội Media Buyer linh hoạt tối ưu phễu.",
          en: "Edited a natural two-person consultation cut framed in front of Seoul Center Clinic, pairing crisp pacing with authoritative social proof and shipping both Full-CTA and _KCTA cuts for flexible funnel testing.",
        },
        deliverables: {
          vi: ["Performance Video Editing", "Phiên bản Full CTA & _KCTA", "Tối ưu phễu NAMDL", "High-ROAS Creative"],
          en: ["Performance Video Editing", "Full-CTA & _KCTA Variants", "NAMDL Funnel Creative", "High-ROAS Cut"],
        },
        liveUrl: "https://drive.google.com/file/d/1emdmwvLnBgZXirF6boFtFohdoJZo573Z/view",
      },
      {
        id: "vca1026x36obd-hook-scale",
        client: "SEOUL CENTER",
        year: "2026",
        category: "scale",
        title: {
          vi: "VCA1026X36OBD — Video Quảng Cáo Triệt Lông Scale 50 Ads & 164 Leads/Tháng",
          en: "VCA1026X36OBD — Hair Removal Ad Creative Scaled to 50 Ads & 164 Leads/Mo",
        },
        summary: {
          vi: "Creative dẫn đầu lượng khách hàng tiềm năng trong tháng (164 leads, CPL 196K) cho dịch vụ Combo Triệt Lông Nano LS 5.0 (Mua 5 Tặng 1, từ 250k) — được 2 Media Buyers nhân rộng tới 50 mẫu quảng cáo.",
          en: "Top monthly lead-generating creative (164 leads at 196K CPL) for the Nano LS 5.0 Hair Removal Combo (Buy 5 Get 1, from 250k) — scaled by two media buyers across 50 active ad units.",
        },
        image: "assets/thumbnails/vca1026x36obd-hook2.jpg",
        coverAspect: "3 / 4",
        coverPosition: "50% 52%",
        coverVariant: "signal-waves",
        coverCode: "VCA1026X36OBD",
        videos: [
          {
            src: "assets/videos/vca1026x36obd-hook2.mp4",
            poster: "assets/thumbnails/vca1026x36obd-hook2.jpg",
            driveId: "1iJISOXqgVAYz8xhTPVGJyJOh4jXxT6M8",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:27",
            quality: "1080P",
            label: { vi: "VCA1026X36OBD · Combo Triệt Lông Nano LS 5.0", en: "VCA1026X36OBD · Nano LS 5.0 Hair Removal Combo" },
          },
        ],
        metrics: [
          { value: "164", label: { vi: "Lead trong tháng", en: "Monthly leads" } },
        ],
        challenge: {
          vi: "Quảng cáo dịch vụ triệt lông (phễu LONG) rất dễ rơi vào tình trạng khách lướt qua nhanh và tăng giá lead khi đẩy ngân sách lớn nếu thiếu hình ảnh bắt mắt và ưu đãi rõ ràng ngay đầu video.",
          en: "Hair-removal ads (LONG funnel) suffer quick scroll-past and rising CPL under larger budgets unless the opening seconds combine eye-catching visuals with an immediately scannable offer.",
        },
        solution: {
          vi: "Mở đầu bằng khung hình mùa hè tươi sáng kết hợp bảng giá dịch vụ minh bạch (250k–550k) và ưu đãi Mua 5 Tặng 1 nổi bật xuyên suốt 27 giây, giúp đội Media Buyer dễ dàng nhân rộng lên 50 mẫu ads mà vẫn giữ CPL dưới 200K.",
          en: "Paired bright summer visuals with a clear service price card (250k–550k) and a bold Buy 5 Get 1 callout in a tight 27-second edit, enabling media buyers to scale across 50 ads while keeping CPL under 200K.",
        },
        deliverables: {
          vi: ["Performance Video Editing", "Thiết kế Card bảng giá", "Tối ưu phễu LONG", "Scale 50 Active Ads"],
          en: ["Performance Video Editing", "Offer Price Card Overlay", "LONG Funnel Creative", "50-Ad Scale Asset"],
        },
        liveUrl: "https://drive.google.com/file/d/1iJISOXqgVAYz8xhTPVGJyJOh4jXxT6M8/view",
      },
      {
        id: "vca0826b15rwa-evergreen-spend",
        client: "SEOUL CENTER CLINIC",
        year: "2026",
        category: "scale",
        title: {
          vi: "VCA0826B15RWA — Creative Cận Cảnh Trị Nám Giữ Ngân Sách 73.9 Triệu",
          en: "VCA0826B15RWA — Close-Up Melasma Hook Sustaining 73.9M VND Spend",
        },
        summary: {
          vi: "Video dẫn đầu tổng chi ngân sách vòng đời (73.9 triệu VNĐ) của Phúc trong phễu NAM+, giữ giá lead ổn định quanh 200K qua nhiều chu kỳ phân phối.",
          en: "Top lifetime-spend creative (73.9M VND) in the NAM+ funnel, maintaining steady 200K CPL performance and 43 monthly leads across extended delivery cycles.",
        },
        image: "assets/thumbnails/vca0826b15rwa.jpg",
        coverAspect: "4 / 5",
        coverPosition: "50% 50%",
        coverVariant: "editorial-bars",
        coverCode: "VCA0826B15RWA",
        videos: [
          {
            src: "assets/videos/vca0826b15rwa.mp4",
            poster: "assets/thumbnails/vca0826b15rwa.jpg",
            driveId: "1L6M-RyeX-64E22NKIbu8aAanm_XFflhf",
            aspect: "1080 / 1350",
            orientation: "portrait",
            duration: "0:39",
            quality: "1080P",
            label: { vi: "VCA0826B15RWA · Bản chính (NAM+)", en: "VCA0826B15RWA · Main Cut (NAM+)" },
          },
        ],
        metrics: [
          { value: "73.9M", label: { vi: "Chi vòng đời (VNĐ)", en: "Lifetime spend (VND)" } },
          { value: "43", label: { vi: "Lead trong tháng", en: "Monthly leads" } },
        ],
        challenge: {
          vi: "Tệp khách hàng quan tâm trị nám thường lướt nhanh qua các video mở đầu kiểu quảng cáo truyền thống. Cần một cú chạm thị giác tức thì để giữ người xem ngay khung hình đầu tiên.",
          en: "Skincare audiences scroll past polished studio intros within a second. The campaign needed an immediate, unmistakable visual hook capable of holding high budgets over months.",
        },
        solution: {
          vi: "Khai thác cảnh quay cận trực diện khoảnh khắc thoa kem lên vùng da nám tạo hiệu ứng dừng ngón tay tự nhiên (pattern interrupt), kết hợp nhịp cắt chặt chẽ để duy trì hiệu quả ngân sách lên tới 73.9 triệu.",
          en: "Opened with an unfiltered close-up of cream applied directly over cheek melasma as a thumb-stopping pattern interrupt, backed by tight retention pacing that sustained 73.9M VND in spend.",
        },
        deliverables: {
          vi: ["Thumb-Stop Visual Hook", "Performance Video Editing", "Evergreen Spend Creative"],
          en: ["Thumb-Stop Visual Hook", "Performance Video Editing", "Evergreen Spend Creative"],
        },
        liveUrl: "https://drive.google.com/file/d/1L6M-RyeX-64E22NKIbu8aAanm_XFflhf/view",
      },
      {
        id: "vca092623fjv6-clinic-authority",
        client: "SEOUL CENTER CLINIC",
        year: "2026",
        category: "scale",
        title: {
          vi: "VCA092623FJV6 — Video Chuyên Viên Phòng Khám Top 2 Lượng Lead Tháng",
          en: "VCA092623FJV6 — In-Clinic Presenter Creative Ranking #2 Monthly Leads",
        },
        summary: {
          vi: "Đứng thứ hai toàn bảng về lượng khách hàng tiềm năng trong tháng (48 leads), tổng chi vòng đời 26.8 triệu VNĐ với cả hai phiên bản có CTA và không CTA.",
          en: "Ranked #2 across all creatives for monthly lead volume (48 leads, 26.8M VND lifetime spend), delivered with both Full-CTA and _KCTA cuts for parallel media buying.",
        },
        image: "assets/thumbnails/vca092623fjv6-main.jpg",
        coverAspect: "3 / 4",
        coverPosition: "50% 34%",
        coverVariant: "matrix-dots",
        coverCode: "VCA092623FJV6",
        videos: [
          {
            src: "assets/videos/vca092623fjv6-main.mp4",
            poster: "assets/thumbnails/vca092623fjv6-main.jpg",
            driveId: "12EFFABXzwRoXoeTb056yFJid5QaJy_QD",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:47",
            quality: "1080P",
            label: { vi: "VCA092623FJV6 · Bản chính (Full CTA)", en: "VCA092623FJV6 · Main Cut (Full CTA)" },
          },
          {
            src: "assets/videos/vca092623fjv6-kcta.mp4",
            poster: "assets/thumbnails/vca092623fjv6-kcta.jpg",
            driveId: "1zyMrieH81FTJrerQJi4-OCcrr2oz-Z7P",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:39",
            quality: "1080P",
            label: { vi: "VCA092623FJV6_KCTA · Bản không CTA", en: "VCA092623FJV6_KCTA · No-CTA Cut" },
          },
        ],
        metrics: [
          { value: "48", label: { vi: "Lead trong tháng", en: "Monthly leads" } },
          { value: "26.8M", label: { vi: "Chi vòng đời (VNĐ)", en: "Lifetime spend (VND)" } },
        ],
        challenge: {
          vi: "Đội ngũ chạy quảng cáo (2 Media Buyers) cần nguồn creative dạng chuyên viên chia sẻ kiến thức tại phòng khám đủ thuyết phục để chạy song song trên nhiều nhóm đối tượng lạnh và ấm.",
          en: "Two media buyers needed an authoritative clinic-presenter asset trustworthy enough to convert both cold prospecting audiences and warm retargeting pools simultaneously.",
        },
        solution: {
          vi: "Dựng mạch chia sẻ trực diện của chuyên viên trong đồng phục Seoul Center Clinic, tối ưu nhịp ngắt câu, phụ đề nhấn từ khóa và bàn giao song song bản Full CTA + bản _KCTA.",
          en: "Crafted a clean presenter-led clinic narrative with tightened jump cuts, scannable kinetic emphasis, and dual Full-CTA + _KCTA exports tailored to distinct ad placements.",
        },
        deliverables: {
          vi: ["Clinic Presenter Edit", "Phiên bản Full CTA & _KCTA", "Tối ưu phễu NAMDL"],
          en: ["Clinic Presenter Edit", "Full-CTA & _KCTA Variants", "NAMDL Funnel Asset"],
        },
        liveUrl: "https://drive.google.com/file/d/12EFFABXzwRoXoeTb056yFJid5QaJy_QD/view",
      },
      {
        id: "vca0926z247t6-lowest-cpl",
        client: "SEOUL CENTER",
        year: "2026",
        category: "efficiency",
        title: {
          vi: "VCA0926Z247T6 — Visual Proof Liệu Trình Laser Kéo CPL Thấp Nhất 127K",
          en: "VCA0926Z247T6 — Laser Procedure Visual Proof Achieving Lowest 127K CPL",
        },
        summary: {
          vi: "Đạt mức chi phí trên mỗi lead thấp nhất toàn bảng (126.965đ) — mang về 17 leads trong tháng chỉ với 2.2 triệu ngân sách trên 10 mẫu quảng cáo.",
          en: "Delivered the lowest cost per lead in the entire performance sheet (126,965 VND), generating 17 monthly leads on just 2.2M VND spend across 10 ad units.",
        },
        image: "assets/thumbnails/vca0926z247t6.jpg",
        coverAspect: "3 / 4",
        coverPosition: "50% 56%",
        coverVariant: "prism-ring",
        coverCode: "VCA0926Z247T6",
        videos: [
          {
            src: "assets/videos/vca0926z247t6.mp4",
            poster: "assets/thumbnails/vca0926z247t6.jpg",
            driveId: "1Yu-ggiE4BqPLZx_j4f6nJd0BoXBfb-wU",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:38",
            quality: "1080P",
            label: { vi: "VCA0926Z247T6 · Liệu trình Laser (NAM+)", en: "VCA0926Z247T6 · Laser Proof (NAM+)" },
          },
        ],
        metrics: [
          { value: "127K", label: { vi: "CPL thấp nhất bảng", en: "Lowest CPL on sheet" } },
        ],
        challenge: {
          vi: "Khi ngân sách test tinh gọn ở phễu NAM+, creative cần chứng minh công nghệ điều trị ngay lập tức thay vì giải thích dài dòng bằng chữ.",
          en: "Under lean test budgets in the NAM+ funnel, the creative needed to prove treatment technology visually rather than relying on lengthy verbal explanations.",
        },
        solution: {
          vi: "Đưa thẳng cảnh quay liệu trình bắn laser thực tế tại Seoul Center làm điểm neo thị giác (visual proof), tối ưu nhịp chuyển cảnh nhanh gọn giúp kéo CPL xuống thấp hơn ~35–50% so với mặt bằng chung.",
          en: "Anchored the edit in real laser-treatment footage as instant visual proof, trimming friction from the opening frames to drive CPL 35–50% below account averages.",
        },
        deliverables: {
          vi: ["Visual Proof Editing", "Tối ưu chi phí Lead (CPL)", "Phễu NAM+ Laser"],
          en: ["Visual Proof Editing", "CPL Efficiency Cut", "NAM+ Laser Funnel"],
        },
        liveUrl: "https://drive.google.com/file/d/1Yu-ggiE4BqPLZx_j4f6nJd0BoXBfb-wU/view",
      },
      {
        id: "vca0826y605yk-high-spend-motion",
        client: "SEOUL CENTER CLINIC",
        year: "2026",
        category: "roas",
        title: {
          vi: "VCA0826Y605YK — Presenter & Motion Line Overlay Bền Bỉ 41.5 Triệu Spend",
          en: "VCA0826Y605YK — Clinic Presenter + Motion Line Overlay at 41.5M Spend",
        },
        summary: {
          vi: "Kết hợp khung hình presenter năng lượng cao tại Seoul Center Clinic với đồ họa đường nét chuyển động (motion line overlay), duy trì 41.5 triệu chi vòng đời và ghi nhận 8.9 triệu doanh thu khách mới.",
          en: "Paired an upbeat clinic presenter with kinetic white motion-line overlays, sustaining 41.5M VND in lifetime spend, 8.9M VND new-client revenue, and 18 monthly leads at 206K CPL.",
        },
        image: "assets/thumbnails/vca0826y605yk-main.jpg",
        coverAspect: "3 / 4",
        coverPosition: "50% 54%",
        coverVariant: "wire-cube",
        coverCode: "VCA0826Y605YK",
        videos: [
          {
            src: "assets/videos/vca0826y605yk-main.mp4",
            poster: "assets/thumbnails/vca0826y605yk-main.jpg",
            driveId: "1CQT-E6M1y-ZcENE7qbkiO6ZHx0mhR61O",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:37",
            quality: "1080P",
            label: { vi: "VCA0826Y605YK · Bản chính (Full CTA)", en: "VCA0826Y605YK · Main Cut (Full CTA)" },
          },
          {
            src: "assets/videos/vca0826y605yk-kcta.mp4",
            poster: "assets/thumbnails/vca0826y605yk-kcta.jpg",
            driveId: "1jtQWSCxhSRH5qIUT3I1zGXIGSwBYRyrX",
            aspect: "1080 / 1920",
            orientation: "portrait-tall",
            duration: "0:29",
            quality: "1080P",
            label: { vi: "VCA0826Y605YK_KCTA · Bản không CTA", en: "VCA0826Y605YK_KCTA · No-CTA Cut" },
          },
        ],
        metrics: [
          { value: "41.5M", label: { vi: "Chi vòng đời (VNĐ)", en: "Lifetime spend (VND)" } },
          { value: "8.9M", label: { vi: "Doanh thu KM (VNĐ)", en: "New revenue (VND)" } },
        ],
        challenge: {
          vi: "Các video nói chuyện một góc máy cố định dễ khiến người xem rời đi sau 3–5 giây đầu nếu thiếu điểm nhấn thị giác dẫn mắt.",
          en: "Static single-camera presenter videos frequently suffer drop-offs within the first 3–5 seconds without visual motion cues to maintain attention.",
        },
        solution: {
          vi: "Bổ sung lớp motion graphic vẽ tay/đường cong động chạy theo nhịp thoại và biểu cảm nhân vật, tạo cảm giác tươi mới nổi bật trên newsfeed mà vẫn giữ trọn độ tin cậy của thương hiệu phòng khám.",
          en: "Layered animated line-art overlays synced to vocal beats and presenter energy, giving the cut high feed contrast while preserving clinical brand polish.",
        },
        deliverables: {
          vi: ["Motion Overlay Post-Production", "Phiên bản Full CTA & _KCTA", "High-Spend NAMDL Creative"],
          en: ["Motion Overlay Post-Production", "Full-CTA & _KCTA Variants", "High-Spend NAMDL Creative"],
        },
        liveUrl: "https://drive.google.com/file/d/1CQT-E6M1y-ZcENE7qbkiO6ZHx0mhR61O/view",
      },
    ],
  },

  // ==========================================================================
  // 2. INDEX / CAPABILITIES WINDOW (EXACT /tools-STYLE RULED ROWS [01]..[04])
  // ==========================================================================
  index: {
    heroTitle: {
      vi: "CHUYÊN MÔN",
      en: "CAPABILITIES INDEX",
    },
    heroLead: {
      vi: "Tổng hợp các năng lực cốt lõi từ sản xuất video quảng cáo & motion đến phân tích dữ liệu marketing. Nhấp vào từng mục để xem công cụ, bàn giao và thời gian thực hiện.",
      en: "Core capabilities across short-form ad video, motion visuals, and marketing data analytics. Open any item to inspect tools, deliverables, and turnaround.",
    },
    categories: [
      {
        id: "video-motion",
        name: { vi: "SẢN XUẤT VIDEO & MOTION", en: "VIDEO & MOTION PRODUCTION" },
        items: [
          {
            id: "ad-video-editing",
            title: { vi: "Dựng Video Quảng Cáo", en: "Ad Video Editing" },
            description: {
              vi: "Dựng video chuyển đổi cho Meta/TikTok Ads, tối ưu cho đội Media Buyer.",
              en: "Conversion-focused ad video editing for Meta/TikTok Ads, built for Media Buyers.",
            },
            type: { vi: "CỐT LÕI", en: "CORE" },
            actionLabel: { vi: "Xem thêm", en: "View more" },
            details: {
              listHeading: { vi: "CÔNG CỤ", en: "TOOLS" },
              timeline: { vi: "~1 ngày / video", en: "~1 day / video" },
              deliverables: {
                vi: ["CapCut", "Canva", "Công cụ AI"],
                en: ["CapCut", "Canva", "AI tools"],
              },
            },
          },
          {
            id: "motion-graphics-visuals",
            title: { vi: "Đồ Họa Chuyển Động & Hình Ảnh", en: "Motion Graphics & Visuals" },
            description: {
              vi: "Kết hợp 2D motion, chữ động, hiệu ứng dẫn mắt và hình ảnh bằng AI để minh họa cơ chế sản phẩm hoặc tạo hook nổi bật.",
              en: "Combining 2D motion, kinetic typography, eye-guiding effects, and AI visuals to illustrate product mechanisms or create scroll-stopping hooks.",
            },
            type: { vi: "SẢN XUẤT", en: "PRODUCTION" },
            actionLabel: { vi: "Xem thêm", en: "View more" },
            details: {
              listHeading: { vi: "CÔNG CỤ", en: "TOOLS" },
              timeline: { vi: "2 – 3 ngày / video", en: "2 – 3 days / video" },
              deliverables: {
                vi: ["CapCut", "Canva", "Công cụ AI"],
                en: ["CapCut", "Canva", "AI tools"],
              },
            },
          },
          {
            id: "short-form-clips",
            title: { vi: "Cắt Dựng Clip Ngắn cho Podcast & Mạng Xã Hội", en: "Short-Form Podcast & Social Clips" },
            description: {
              vi: "Chuyển đổi podcast hoặc video ngang thành clip dọc 9:16 tối ưu cho TikTok, Reels và Shorts.",
              en: "Transforming podcasts and horizontal footage into 9:16 vertical clips optimized for TikTok, Reels, and Shorts.",
            },
            type: { vi: "VIDEO NGẮN", en: "SHORT-FORM" },
            actionLabel: { vi: "Xem thêm", en: "View more" },
            details: {
              listHeading: { vi: "CÔNG CỤ", en: "TOOLS" },
              timeline: { vi: "~1 – 2 ngày / clip", en: "~1 – 2 days / clip" },
              deliverables: {
                vi: ["CapCut", "Canva", "Công cụ AI"],
                en: ["CapCut", "Canva", "AI tools"],
              },
            },
          },
        ],
      },
      {
        id: "marketing-analytics",
        name: { vi: "PHÂN TÍCH DỮ LIỆU MARKETING", en: "MARKETING DATA ANALYTICS" },
        items: [
          {
            id: "marketing-data-analysis",
            title: { vi: "Phân Tích & Trực Quan Hóa Dữ Liệu Marketing", en: "Marketing Data Analysis & Visualization" },
            description: {
              vi: "Khai phá, làm sạch, phân tích dữ liệu và đề xuất khuyến nghị marketing.",
              en: "Exploring, cleaning, and analyzing data to deliver marketing recommendations.",
            },
            type: { vi: "DỮ LIỆU", en: "ANALYTICS" },
            actionLabel: { vi: "Xem thêm", en: "View more" },
            details: {
              timeline: { vi: "3 – 7 ngày / bộ dữ liệu", en: "3 – 7 days / dataset" },
              deliverables: {
                vi: [
                  "Làm sạch & truy vấn dữ liệu (SQL / R / Excel)",
                  "Biểu đồ & dashboard (Tableau / RStudio)",
                  "Báo cáo insight & khuyến nghị hành động",
                ],
                en: [
                  "Data cleaning & querying (SQL / R / Excel)",
                  "Charts & dashboards (Tableau / RStudio)",
                  "Actionable insights & marketing recommendations",
                ],
              },
            },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // 3. ABOUT WINDOW
  // ==========================================================================
  about: {
    heroTitle: {
      vi: "VÌ SAO NÊN\nCHỌN TÔI?",
      en: "WHY CHOOSE ME?",
    },
    portraitImage: "assets/images/phuc-portrait.jpg", // Ảnh chân dung tỷ lệ 4:5 (đã crop gọn phần trống bên trái)
    portraitLabel: {
      vi: "CHÂN DUNG // 01",
      en: "PORTRAIT // 01",
    },
    bioLead: {
      vi: "Tôi làm việc tại giao điểm giữa video, motion design và tư duy dữ liệu. Biến footage thô thành những sản phẩm sáng tạo mang lại chuyển đổi cao.",
      en: "I work where video, motion design, and data thinking meet. Turning raw footage into high-converting creative assets.",
    },
    bioBody: {
      vi: "Thay vì dựng phim thuần theo cảm tính, tôi đọc các chỉ số đằng sau mỗi chiến dịch: điều gì giữ chân người xem, điều gì kéo giảm CPL và điều gì tạo ra ROAS thật. Từ video quảng cáo hiệu suất đến motion reels, mỗi khung hình đều đảm nhiệm một mục tiêu rõ ràng.",
      en: "Instead of editing purely on instinct, I read the metrics behind every campaign: what holds attention, what lowers CPL, and what drives real ROAS. From direct-response ad cuts to motion reels, every frame is built with a clear job to do.",
    },
    stats: [
      { value: "07+", label: { vi: "THÁNG KINH NGHIỆM", en: "MONTHS EXPERIENCE" } },
      { value: "100%", label: { vi: "TẬP TRUNG CHẤT LƯỢNG", en: "CRAFT FOCUSED" } },
    ],
    faqHeading: {
      vi: "CÂU HỎI THƯỜNG GẶP",
      en: "FREQUENTLY ASKED QUESTIONS",
    },
    faqs: [
      {
        q: {
          vi: "Quy trình bắt đầu một dự án mới diễn ra như thế nào?",
          en: "How does a typical project engagement start?",
        },
        a: {
          vi: "Bắt đầu bằng một buổi trao đổi ngắn 20–30 phút để nắm rõ mục tiêu, phạm vi và thời hạn. Sau đó tôi gửi đề xuất rõ ràng gồm lộ trình, hạng mục bàn giao và chi phí cố định trước khi triển khai.",
          en: "We begin with a focused 20–30 minute call to align on goals, scope, and timeline. From there, I share a clear proposal outlining milestones, deliverables, and fixed pricing before kickoff.",
        },
      },
      {
        q: {
          vi: "Thời gian hoàn thành trung bình cho một dự án là bao lâu?",
          en: "What is the usual timeline for a project?",
        },
        a: {
          vi: "Tùy vào độ phức tạp: làm 1 video sẽ trả trong vòng 1 ngày; một video có motion và hiệu ứng phức tạp thường lâu hơn, khoảng 2 đến 3 ngày.",
          en: "It depends on scope: a standard video is delivered within 1 day, while a video with complex motion graphics and effects typically takes around 2–3 days.",
        },
      },
      {
        q: {
          vi: "Bạn có nhận hợp tác làm việc từ xa với khách hàng quốc tế không?",
          en: "Do you work remotely with international teams?",
        },
        a: {
          vi: "Có. Toàn bộ quy trình trao đổi, phản hồi và bàn giao được tối ưu cho làm việc từ xa (hỗ trợ song ngữ Việt / Anh) và linh hoạt theo múi giờ của khách hàng.",
          en: "Yes. Communication, reviews, and handoff are built for seamless remote collaboration across time zones in both English and Vietnamese.",
        },
      },
      {
        q: {
          vi: "Tôi có thể tự cập nhật nội dung sau khi bàn giao không?",
          en: "Will I be able to update content myself after handoff?",
        },
        a: {
          vi: "Chắc chắn. Mọi sản phẩm bàn giao đều có cấu trúc sạch sẽ, tách biệt phần dữ liệu cùng hướng dẫn ngắn gọn để bạn tự thay chữ, dự án và hình ảnh bất cứ lúc nào.",
          en: "Absolutely. Every build ships with clean separation of content and concise handoff documentation so you can edit text, projects, and visuals anytime.",
        },
      },
    ],
  },

  // ==========================================================================
  // 4. CONTACT WINDOW
  // ==========================================================================
  contact: {
    heroTitle: {
      vi: "KẾT NỐI &\nHỢP TÁC",
      en: "START A\nCONVERSATION",
    },
    heroLead: {
      vi: "Đang ấp ủ một sản phẩm mới, muốn làm mới thương hiệu hoặc tìm người đồng hành cho dự án sắp tới? Gửi lời nhắn ngắn bên dưới.",
      en: "Planning a launch, refreshing your brand, or looking for a creative partner on your next build? Drop a quick note below.",
    },
    emailLabel: { vi: "GMAIL", en: "GMAIL" },
    copyEmailLabel: { vi: "SAO CHÉP EMAIL", en: "COPY EMAIL" },
    copyPhoneLabel: { vi: "SAO CHÉP SĐT", en: "COPY PHONE" },
    phoneLabel: { vi: "SỐ ĐIỆN THOẠI", en: "PHONE" },
    downloadCvLabel: { vi: "TẢI CV ↓", en: "DOWNLOAD CV ↓" },
    cvPendingNotice: { vi: "CV sẽ được cập nhật sớm.", en: "CV will be uploaded soon." },
    copiedLabel: { vi: "ĐÃ SAO CHÉP ✓", en: "COPIED ✓" },
  },

  // ==========================================================================
  // 5. SHARED SYSTEM UI STRINGS
  // ==========================================================================
  ui: {
    userLabel: { vi: "USER", en: "USER" },
    roleLabel: { vi: "ROLE", en: "ROLE" },
    tzLabel: { vi: "TIME ZONE", en: "TIME ZONE" },
    timeLabel: { vi: "LOCAL TIME", en: "LOCAL TIME" },
    swagLabel: { vi: "SWAG", en: "SWAG" },
    inboxLabel: { vi: "INBOX", en: "INBOX" },
    totalLabel: { vi: "TỔNG CỘNG", en: "TOTAL" },
    typeLabel: { vi: "LOẠI", en: "TYPE" },
    categoryLabel: { vi: "NHÓM", en: "CATEGORY" },
    endOfFile: { vi: "--- KẾT THÚC TỆP ---", en: "--- END OF FILE ---" },
    statusComplete: { vi: "TRẠNG THÁI : HOÀN TẤT", en: "STATUS : COMPLETE" },
    fromLabel: { vi: "TỪ", en: "FROM" },
    backToWork: { vi: "← Quay lại danh sách dự án", en: "← Back to Work" },
    viewProject: { vi: "Xem & phát", en: "Watch case" },
    watchVideo: { vi: "XEM VIDEO", en: "WATCH" },
    clipsLabel: { vi: "VIDEO", en: "CLIPS" },
    nowPlayingLabel: { vi: "ĐANG PHÁT", en: "NOW PLAYING" },
    openInDrive: { vi: "Mở trên Drive ↗", en: "Open in Drive ↗" },
    variationsLabel: { vi: "BIẾN THỂ VIDEO", en: "VIDEO VARIATIONS" },
    liveLink: { vi: "Mở liên kết ↗", en: "Open link ↗" },
    challengeHeading: { vi: "BỐI CẢNH & THÁCH THỨC", en: "THE CHALLENGE" },
    solutionHeading: { vi: "GIẢI PHÁP TRIỂN KHAI", en: "THE APPROACH" },
    deliverablesHeading: { vi: "HẠNG MỤC BÀN GIAO", en: "DELIVERABLES" },
    timelineLabel: { vi: "THỜI GIAN DỰ KIẾN", en: "TYPICAL TIMELINE" },
    idealForLabel: { vi: "PHÙ HỢP VỚI", en: "IDEAL FOR" },
    inquireThis: { vi: "Trao đổi về hạng mục này →", en: "Inquire about this →" },
    openMenu: { vi: "Mở menu", en: "Open menu" },
    closeMenu: { vi: "Đóng", en: "Close" },
    searchPlaceholder: {
      vi: "Tìm cửa sổ, dự án, dịch vụ hoặc lệnh nhanh...",
      en: "Search windows, projects, services, or commands...",
    },
    mobileSearchPlaceholder: {
      vi: "Tìm dự án, dịch vụ, lệnh nhanh...",
      en: "Search projects, services...",
    },
    noResults: {
      vi: "Không tìm thấy kết quả phù hợp.",
      en: "No matching items found.",
    },
    dock: {
      spotlight: { vi: "Tìm kiếm (Ctrl+K)", en: "Spotlight (Ctrl+K)" },
      language: { vi: "Đổi ngôn ngữ VI/EN", en: "Switch VI/EN" },
      lightMode: { vi: "Chế độ Sáng", en: "Light mode" },
      darkMode: { vi: "Chế độ Tối", en: "Dark mode" },
      swagOn: { vi: "Tắt hiệu ứng (Swag Off)", en: "Disable effects (Swag Off)" },
      swagOff: { vi: "Bật hiệu ứng (Swag On)", en: "Enable effects (Swag On)" },
    },
    quickActions: {
      sectionTitle: { vi: "LỆNH NHANH", en: "QUICK ACTIONS" },
      windowsSection: { vi: "CỬA SỔ", en: "WINDOWS" },
      projectsSection: { vi: "DỰ ÁN", en: "PROJECTS" },
      indexSection: { vi: "CHUYÊN MÔN & DỊCH VỤ", en: "INDEX & SERVICES" },
      toggleTheme: { vi: "Chuyển đổi Giao diện Sáng / Tối", en: "Toggle Light / Dark Mode" },
      toggleLang: { vi: "Chuyển đổi Ngôn ngữ Việt / Anh", en: "Switch Language (VI / EN)" },
      toggleSwag: { vi: "Bật / Tắt Film Grain & Con trỏ Custom", en: "Toggle Film Grain & Custom Cursor" },
      copyEmail: { vi: "Sao chép địa chỉ Email", en: "Copy Contact Email" },
      tileWindows: { vi: "Mở xếp tầng tất cả cửa sổ", en: "Cascade All Windows" },
      closeAll: { vi: "Đóng tất cả cửa sổ (Xem Desktop)", en: "Close All Windows (Show Desktop)" },
    },
    desktopHint: {
      vi: "NHẤP THƯ MỤC ĐỂ MỞ · KÉO ĐỂ SẮP XẾP · CTRL+K TÌM NHANH",
      en: "CLICK FOLDERS TO OPEN · DRAG TO ARRANGE · CTRL+K SEARCH",
    },
  },
};
