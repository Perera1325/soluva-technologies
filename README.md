# Soluva Technologies website

Turning Complexity Into Clarity.

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide. The site is exported as static files, so it needs no server, database or API key.

## Run it on your computer
Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run preview    # serve out/ locally
npm run typecheck
```

## Get the code
```bash
git clone https://github.com/Perera1325/soluva-technologies.git
cd soluva-technologies
npm install
```

## Deploy on Netlify
1. In Netlify, add a new project by importing the GitHub repository. `netlify.toml` already sets the build command (`npm run build`) and publish folder (`out`).
2. Deploy.
3. In the project's **Forms** section, enable form detection, then trigger a new deploy.
4. Add an email notification for the `business-inquiry` form, so enquiries reach your inbox.
5. Send a test enquiry from the live site and check that it appears in Forms.
6. With a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain` in the environment variables and redeploy.

The contact and feedback forms only work on Netlify. On your computer it shows a "not sent" message and keeps the typed text. On another host, replace the `fetch` address in `src/components/ContactForm.tsx` with your form service.

## Publishing client reviews
Reviews arrive in Netlify under the `client-feedback` form (add an email notification for it too). Nothing appears on the site automatically. If the client ticked the publish box, copy the review into `src/lib/reviews.ts`, then commit and push.

## Edit the content
| What | Where |
|---|---|
| Official email, phone, company social links | `src/lib/site.ts` (`contact`) |
| Founder message, interests, profile links | `src/lib/site.ts` (`founder`) |
| Founder photo | add `public/founder.jpg`, set `founder.photo` to `"/founder.jpg"` |
| Solutions, industries, products, articles | `src/lib/content.ts` |
| Services | `src/lib/services.ts` |
| Client reviews | `src/lib/reviews.ts` |
| Work shown on the home page and /work, with screenshots | `src/lib/projects.ts`, `public/projects/` |
| Privacy notice | `src/app/privacy/page.tsx` |
| Colours and shared styles | `src/app/globals.css` |

## Before you launch
- Read the founder message and privacy notice, and change anything that is not accurate.
- Replace the sample articles. They are hidden from search engines (`robots` in `src/app/insights/[slug]/page.tsx`); remove that setting for real articles.
- Add the official contact details.
- Check that the name "Soluva" is free for company registration, trademark and domain.

## Artwork
The robots in `public/robots` are original 3D renders made with `design/robots.py` (Blender Python module: `pip install bpy`, then `python robots.py solu data logi hr support`). The script writes PNG files, which were then cropped and converted to WebP. Social sharing images are in `public/og`. No stock or third-party images are used. Font: Sora, bundled through Fontsource.
