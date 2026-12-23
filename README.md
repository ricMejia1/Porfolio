# Ricardo Mejia — Engineering Portfolio

Live site: [ricardomejia.dev](https://ricardomejia.dev/)

The static portfolio showcases Ricardo's Texas A&M mechatronics engineering degree, industrial engineering internships, and selected engineering and software projects. Public team repositories retain their original provenance.

## Site structure

- `index.html`: graduate profile, featured projects, skills, experience and contact.
- `projects.js`: 15-project catalogue with category filters and the current public repository links.
- `projects/nasa-vital-micro-buoy/`: capstone case study, hardware contributions and documented testing limitations.
- `projects/smartglow/`: IoT project case study and current firmware/dashboard archive.
- `GradeCalculator.html`: standalone weighted grade utility.
- `games.js`: existing interactive browser game collection.
- `contact.html`, `thanks.html`: contact and confirmation pages.

## Local development

```sh
git clone https://github.com/ricMejia1/Porfolio.git
cd Porfolio
python -m http.server 8000
```

Open http://localhost:8000. The site uses HTML, CSS and JavaScript without a build step. GitHub Pages publishes `main`; `CNAME` preserves the custom domain. Form submissions use the existing Formspree endpoint.

All new capstone and vehicle photos are from the corresponding public GitHub project archives. Images are optimized for the web; the original engineering files remain in their repositories. The case study distinguishes tested prototype observations from modeled performance and open validation needs.
