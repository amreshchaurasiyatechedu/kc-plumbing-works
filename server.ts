import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface BaseEnquiry {
  id: string;
  type: 'general' | 'project';
  createdAt: string;
}

interface GeneralEnquiryRecord extends BaseEnquiry {
  type: 'general';
  customerName: string;
  mobileNumber: string;
  serviceRequired: string;
  location: string;
  description: string;
}

interface ProjectEnquiryRecord extends BaseEnquiry {
  type: 'project';
  contactName: string;
  contactNumber: string;
  projectLocation: string;
  projectType: string;
  numberOfFloors: string;
  requiredServices: string[];
  constructionStage: 'New Construction' | 'Renovation';
  projectDescription: string;
}

type EnquiryRecord = GeneralEnquiryRecord | ProjectEnquiryRecord;

let writeQueue: Promise<void> = Promise.resolve();

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLength);
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[\s\-()+]/g, '');
  return /^\d{10,13}$/.test(digits);
}

async function readEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function appendEnquiry(record: EnquiryRecord): Promise<void> {
  const task = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readEnquiries();
    existing.push(record);
    const tmpFile = path.join(DATA_DIR, `enquiries.${Date.now()}.tmp.json`);
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
    await fs.rename(tmpFile, ENQUIRIES_FILE);
  });
  writeQueue = task.catch(() => {});
  return task;
}

function generateReferenceId(prefix: 'GEN' | 'PRJ'): string {
  const now = new Date();
  const y = now.getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `KC-${prefix}-${y}-${rand}`;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'kc-plumbing-works' });
  });

  app.get('/api/maps-config', (_req: Request, res: Response) => {
    const apiKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      '';
    res.json({ apiKey });
  });

  app.post('/api/enquiries/general', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const customerName = sanitizeText(body?.customerName, 120);
      const mobileNumber = sanitizeText(body?.mobileNumber, 25);
      const serviceRequired = sanitizeText(body?.serviceRequired, 120);
      const location = sanitizeText(body?.location, 180);
      const description = sanitizeText(body?.description, 1500);

      if (customerName.length < 2) {
        res.status(400).json({ error: 'Please enter your full name.' });
        return;
      }
      if (!isValidPhone(mobileNumber)) {
        res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
        return;
      }
      if (!serviceRequired) {
        res.status(400).json({ error: 'Please select the required service.' });
        return;
      }
      if (location.length < 2) {
        res.status(400).json({ error: 'Please enter your work location.' });
        return;
      }
      if (description.length < 5) {
        res.status(400).json({ error: 'Please provide a brief description of the work required.' });
        return;
      }

      const record: GeneralEnquiryRecord = {
        id: generateReferenceId('GEN'),
        type: 'general',
        createdAt: new Date().toISOString(),
        customerName,
        mobileNumber,
        serviceRequired,
        location,
        description,
      };

      await appendEnquiry(record);
      res.status(201).json({
        success: true,
        referenceId: record.id,
        createdAt: record.createdAt,
        message: 'Thank you. Your service enquiry has been received by KC PLUMBING WORKS.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to submit your enquiry right now. Please call +91 92718 43435 directly.',
      });
    }
  });

  app.post('/api/enquiries/project', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const contactName = sanitizeText(body?.contactName, 140);
      const contactNumber = sanitizeText(body?.contactNumber, 25);
      const projectLocation = sanitizeText(body?.projectLocation, 180);
      const projectType = sanitizeText(body?.projectType, 100);
      const numberOfFloors = sanitizeText(body?.numberOfFloors, 40);
      const constructionStage =
        body?.constructionStage === 'Renovation' ? 'Renovation' : 'New Construction';
      const projectDescription = sanitizeText(body?.projectDescription, 2000);
      const rawServices = Array.isArray(body?.requiredServices)
        ? body.requiredServices
        : [];
      const requiredServices = rawServices
        .map((item) => sanitizeText(item, 80))
        .filter(Boolean)
        .slice(0, 12);

      if (contactName.length < 2) {
        res.status(400).json({ error: 'Please enter your name or company name.' });
        return;
      }
      if (!isValidPhone(contactNumber)) {
        res.status(400).json({ error: 'Please enter a valid 10-digit contact number.' });
        return;
      }
      if (projectLocation.length < 2) {
        res.status(400).json({ error: 'Please enter the project location.' });
        return;
      }
      if (!projectType) {
        res.status(400).json({ error: 'Please select a project type.' });
        return;
      }
      if (!numberOfFloors) {
        res.status(400).json({ error: 'Please specify the number of floors.' });
        return;
      }
      if (requiredServices.length === 0) {
        res.status(400).json({ error: 'Please select at least one required service.' });
        return;
      }
      if (projectDescription.length < 5) {
        res.status(400).json({ error: 'Please provide your project scope and requirements.' });
        return;
      }

      const record: ProjectEnquiryRecord = {
        id: generateReferenceId('PRJ'),
        type: 'project',
        createdAt: new Date().toISOString(),
        contactName,
        contactNumber,
        projectLocation,
        projectType,
        numberOfFloors,
        requiredServices,
        constructionStage,
        projectDescription,
      };

      await appendEnquiry(record);
      res.status(201).json({
        success: true,
        referenceId: record.id,
        createdAt: record.createdAt,
        message: 'Project quotation request received. Our team will contact you shortly.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to submit project request right now. Please call +91 92718 43435 directly.',
      });
    }
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;
    const today = new Date().toISOString().split('T')[0];
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        `  <url>\n` +
        `    <loc>${baseUrl}/</loc>\n` +
        `    <lastmod>${today}</lastmod>\n` +
        `    <changefreq>weekly</changefreq>\n` +
        `    <priority>1.0</priority>\n` +
        `  </url>\n` +
        `</urlset>\n`
    );
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '1d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KC PLUMBING WORKS server listening on port ${PORT}`);
  });
}

startServer();
