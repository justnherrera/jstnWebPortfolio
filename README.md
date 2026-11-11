# Justine Herrera | Personal Portfolio

**Computer Engineering Student | Software Development | Data Analytics | Hardware & IoT Systems**

A modern, interactive personal portfolio showcasing my technical skills, academic projects, professional experience, and continuous growth in the technology industry.

This portfolio reflects my multidisciplinary background in **programming, data analytics, computer hardware, and networking**, combining engineering fundamentals with practical problem-solving and thoughtful design.

### Live Website

**[Explore My Portfolio](https://justnherrera.github.io/jstnWebPortfolio/)**

---

## About Me

I'm a Computer Engineering student at **STI College Fairview** with an interest in software development, data analytics, embedded systems, and emerging technologies.

My academic projects have provided opportunities to explore both hardware and software development, while my professional background in customer service, technical support, and business operations has strengthened my communication, analytical thinking, leadership, and problem-solving abilities.

I'm continuously expanding my technical expertise and building projects that address real-world challenges.

## Featured Projects

### 01. IoT Passenger Tracking & Fleet Management System

*Ongoing Capstone Project*

A proposed IoT-driven system for modern jeepney vehicles, integrating real-time vehicle tracking, passenger occupancy monitoring, electronic fare collection, and fleet management.

**Key Technologies:** IoT, ESP32, GPS, RFID, Web & Mobile Applications

### 02. AquaCare Solutions

*Academic IoT Project | March 2026*

An automated aquarium monitoring prototype designed to help maintain suitable water quality and temperature through sensors, microcontroller programming, and automated control mechanisms.

**Focus:** Embedded Systems, Electronics, IoT, Hardware Integration

### 03. LockTIP — Campus Locker Reservation System

*Academic Web Development Project | April 2023*

A web-based platform designed to simplify campus locker availability checking and reservation management.

**Technologies:** HTML, CSS, JavaScript, Web Development

### 04. Python Data Analytics & Visualization

*Academic Project | March 2023*

An academic project exploring data processing, analysis, and visualization using Python and its data-related libraries.

**Technologies:** Python, pandas, NumPy, Matplotlib

---

## Technical Skills

| Discipline | Technologies & Tools |
|---|---|
| Programming & Development | Python, C++, PHP, JavaScript, HTML, CSS, React |
| Data Analytics | pandas, NumPy, Matplotlib, Microsoft Excel, Google Sheets |
| Databases | MySQL |
| Hardware & Networking | Computer Hardware, Electronics, IoT Fundamentals, Cisco Networking Fundamentals |
| Design & Multimedia | AutoCAD, Canva, Adobe Photoshop, Adobe Illustrator, Adobe Premiere Pro |
| Other Tools | WordPress, Microsoft Office, Google Workspace |

## Portfolio Features

This website was developed using **HTML5, CSS3, and JavaScript**, with an emphasis on interactivity, responsive design, and modern frontend development.

- Dark, cinematic interface with neon engineering-inspired graphics
- Animated introduction and interactive hero section
- Responsive navigation and smooth scrolling
- Project explorer with category filtering
- Interactive project previews, image galleries, and case studies
- Technical skills showcase with recognizable technology icons
- Dedicated education and work experience sections
- Personal photo gallery with swipe interactions
- Contact links and email integration
- Mobile-friendly layouts and accessibility considerations

## Technologies Used

**Core Technologies:** HTML5, CSS3, JavaScript

**Libraries & Resources:** Bootstrap Icons, GSAP, ScrollTrigger, and other frontend animation utilities used in the project.

**Hosting:** GitHub Pages

## Project Structure

```text
JustineWebPortfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
├── images/
│   ├── brand/
│   ├── personal/
│   └── projects/
├── videos/
├── html/
│   └── project-case-study-template.html
├── assets/
└── README.md
```

## Running Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/justnherrera/jstnWebPortfolio.git
   ```

2. Open the project folder in Visual Studio Code.

3. Run `index.html` using the **Live Server** extension or another local HTTP server.

4. Open the local development URL in your browser.

No backend or database setup is required to view the portfolio.

## Customization

Portfolio content is maintained primarily through `js/data.js`, including:

- Personal introduction and rotating professional titles
- Technical skills
- Academic projects
- Work experience and educational background
- Project thumbnails and image galleries
- Social media links

Visual styling and animations can be modified through `css/style.css` and `js/main.js`.

## Contact

I'm open to conversations about technology, software development, data analytics, and potential professional opportunities.

**Email:** [justnherrera@gmail.com](mailto:justnherrera@gmail.com)

**LinkedIn:** [Justine Herrera](https://www.linkedin.com/in/justine-herrera-09989223a/)

**Instagram:** [@justineherrera](https://www.instagram.com/justineherrera/)

**Facebook:** [Justine Herrera](https://www.facebook.com/jstn.hererra/)

---

## Development Status

This portfolio is an evolving personal project. New technical projects, improvements, and interactive features will be incorporated as I continue developing my skills.

## License & Credits

Website design and implementation © 2026 Justine Herrera.

Personal photographs, original project assets, and portfolio branding are retained by their respective owners. Third-party libraries, icons, and resources remain subject to their respective licenses.

---

**Designed & developed by Justine Herrera**

*Bridging code, data, and hardware.*

## Python Data Analysis & Visualization — Nested activity folders (V4)

The **Python Data Analysis & Visualization** project is a **parent folder** inside Projects. Click it to browse six individual activities. Click an activity for its details and image gallery, and download the Jupyter notebook/CSV when provided. Use the breadcrumb's Back button to return to the project explorer.

All activity records are in `js/data.js` under `activities`. To add one:
1. Add a new activity object with a unique `id`, `title`, `thumbnail`, `gallery`, `summary`, `problem`, `solution`, `role`, `results`, `technologies`, and `features`. Optional fields: `source` and `dataset`.
2. Add its `id` to the `children` array of the `analytics` parent project.
3. Put images in `images/projects/python-analytics/`, notebooks in `assets/notebooks/`, and CSVs in `assets/datasets/`.

**Evidence note:** The MLBB, wine, outlier, NBA, and cleaning pages are based on the uploaded academic notebooks and screenshots. The earthquake folder contains a supplied CSV **without** a matching analysis notebook, and is clearly labelled dataset-only. The polished cover images are stylized illustrations, not verified quantitative outcomes. The large `wine-dataset.csv` is not bundled (~48 MB); to reproduce that notebook locally, supply the original CSV yourself. The outlier notebook references `Outliers_Data.csv`, which was not included.
