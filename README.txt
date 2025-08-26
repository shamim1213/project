Portfolio Website — Setup & Customization Guide
==============================================

1. Contact Form Setup (Formspree or EmailJS)
--------------------------------------------

A. Formspree (default, recommended for static sites)
   1. Go to https://formspree.io and sign up.
   2. Create a new form, copy your Form ID (e.g., 'yourFormID').
   3. In contact.html, replace the form action URL:
      <form action="https://formspree.io/f/yourFormID" ...>
   4. Save and deploy. Test the form — messages will be sent to your email.

B. EmailJS (alternative, requires free account)
   1. Go to https://www.emailjs.com and sign up.
   2. Create an email service, email template, and get your User ID.
   3. Add EmailJS SDK to contact.html:
      <script src="https://cdn.emailjs.com/dist/email.min.js"></script>
   4. In main.js, replace the form submit handler with EmailJS code (see EmailJS docs).
   5. Configure your service/template/user IDs in the JS.
   6. Save and deploy. Test the form.

2. Change Primary/Accent Colors
-------------------------------
- Open styles.css.
- Edit these CSS variables at the top:
    --primary: #4F46E5;   (Indigo)
    --accent:  #06B6D4;   (Cyan)
- Save and refresh to see changes.

3. Add Projects to projects.json
-------------------------------
- Open projects.json.
- Add a new object to the array:
  {
    "title": "New Project",
    "shortDescription": "Short summary.",
    "images": ["images/newproject.webp"],
    "techStack": ["Tech1", "Tech2"],
    "demoLink": "https://demo.com",
    "repoLink": "https://github.com/username/newproject",
    "longDescription": "Detailed description."
  }
- Add and optimize your image in the images/ folder (use .webp for best performance).

4. Deploy as Static Site (GitHub Pages or Netlify)
--------------------------------------------------
A. GitHub Pages:
   1. Push all files to a GitHub repository.
   2. Go to repo Settings > Pages.
   3. Set source to 'main' branch, root folder.
   4. Visit your published site at https://username.github.io/repo-name

B. Netlify:
   1. Go to https://netlify.com and sign up.
   2. Click 'Add new site' > 'Import an existing project'.
   3. Connect your GitHub repo or drag-and-drop your folder.
   4. Netlify will deploy and give you a live URL.

5. Accessibility & SEO
----------------------
- All pages use semantic HTML, ARIA attributes, and JSON-LD structured data.
- Each page has unique <title>, meta description, and OpenGraph tags.
- Images use alt text and are lazy-loaded for performance.

6. Customization
----------------
- Update your name, bio, education, and social links in the HTML files.
- Replace images in the images/ folder as needed.
- For more icons, use inline SVGs or add Font Awesome CDN in the <head>.

Enjoy your new portfolio!
