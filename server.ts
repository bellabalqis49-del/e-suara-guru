import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

app.post('/api/polish-reflection', async (req, res) => {
  try {
    const {
      subject,
      className,
      description,
      feelings,
      evaluation,
      analysis,
      conclusion,
      actionPlan,
      format,
    } = req.body ?? {};

    const requiredFields = [
      description,
      feelings,
      evaluation,
      analysis,
      conclusion,
      actionPlan,
    ];

    if (requiredFields.some((f) => !String(f ?? '').trim())) {
      res.status(400).json({
        error:
          'Keenam-enam fasa Model Refleksi Gibbs (1988) wajib dilengkapkan sebelum diperkemas.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(200).json({
        configured: false,
        polishedText: null,
        message:
          'Kunci API Gemini belum dikonfigurasi pada pelayan. Format automatik Bahasa Melayu sedia digunakan.',
      });
      return;
    }

    const formatInstruction =
      format === 'ringkas'
        ? 'FORMAT B (REFLEKSI RINGKAS UNTUK RPH): Gabungkan keenam-enam fasa menjadi satu atau beberapa perenggan yang padat, kemas, gramatis dan terus sesuai ditampal ke dalam ruangan refleksi RPH.'
        : `FORMAT A (REFLEKSI TERPERINCI): Hasilkan teks mengikut struktur tepat enam fasa Model Gibbs (1988) berikut:\n\nREFLEKSI PENGAJARAN DAN PEMBELAJARAN\n\n1. Penerangan (Description)\n[isi]\n\n2. Perasaan (Feelings)\n[isi]\n\n3. Penilaian (Evaluation)\n[isi]\n\n4. Analisis (Analysis)\n[isi]\n\n5. Kesimpulan (Conclusion)\n[isi]\n\n6. Pelan Tindakan (Action Plan)\n[isi]`;

    const prompt = [
      `Mata Pelajaran: ${String(subject ?? '').trim() || 'Tidak dinyatakan'}`,
      `Kelas: ${String(className ?? '').trim() || 'Tidak dinyatakan'}`,
      `1. Penerangan (Description): ${String(description).trim()}`,
      `2. Perasaan (Feelings): ${String(feelings).trim()}`,
      `3. Penilaian (Evaluation): ${String(evaluation).trim()}`,
      `4. Analisis (Analysis): ${String(analysis).trim()}`,
      `5. Kesimpulan (Conclusion): ${String(conclusion).trim()}`,
      `6. Pelan Tindakan (Action Plan): ${String(actionPlan).trim()}`,
      '',
      formatInstruction,
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction:
        'Anda ialah pakar penyuntingan penulisan refleksi guru di Malaysia berasaskan Model Refleksi Gibbs (1988). Tugas anda ialah menyusun dan memperkemas jawapan asal guru supaya menggunakan Bahasa Melayu yang gramatis, formal, dan profesional. PERATURAN KETAT: (1) Kekalkan maksud asal guru sepenuhnya. (2) JANGAN reka sebarang fakta, aktiviti, atau pengalaman yang tidak dinyatakan oleh guru. (3) JANGAN ubah sebarang angka seperti jumlah kehadiran murid. (4) JANGAN tambah perasaan yang tidak dinyatakan oleh guru. (5) Berikan teks refleksi sahaja tanpa ulasan tambahan.',
      input: prompt,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const polishedText = interaction.output_text?.trim();
    if (!polishedText) {
      res.status(502).json({
        error: 'Tiada teks diterima daripada pelayan AI.',
      });
      return;
    }

    res.json({ configured: true, polishedText });
  } catch (err) {
    console.error('Error in /api/polish-reflection:', err);
    res.status(500).json({
      error: 'Gagal menghubungi perkhidmatan penambahbaikan AI.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`e-SUARA GURU server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
