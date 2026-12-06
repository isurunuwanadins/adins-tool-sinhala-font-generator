"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import {
  ChevronLeft,
  Download,
  Copy,
  Check,
  Sparkles,
  Palette,
  Sun,
  Moon,
  Save,
  Trash2,
  Printer,
  FileText,
  PanelLeftClose,
  PanelLeftOpen,
  CheckCircle2,
  RotateCw,
  Type,
  Upload,
} from 'lucide-react';

interface FontOption {
  id: string;
  name: string;
  description: string;
  fontFamily: string;
  fontWeight: 'normal' | 'bold' | '600' | '700' | '800' | '900';
  isItalic?: boolean;
  icon: string;
  ttfFile?: string;
}

const LOCAL_SINHALA_TTFS: FontOption[] = [
  { id: 'UN-Alakamanda', name: 'ආලකමන්දා — Alakamanda (Calligraphy)', description: 'Artistic Sinhala calligraphy', fontFamily: 'UN_Alakamanda', fontWeight: 'normal', icon: '✍️', ttfFile: 'UN-Alakamanda-4-95.ttf' },
  { id: 'UN-Indeewaree', name: 'ඉන්දීවරී — Indeewaree (Decorative)', description: 'Decorative curved display', fontFamily: 'UN_Indeewaree', fontWeight: 'normal', icon: '🌸', ttfFile: 'UN-Indeewaree.ttf' },
  { id: 'UN-Dharanee', name: 'ධරණී — Dharanee (Heavy Brush)', description: 'Bold heavy display script', fontFamily: 'UN_Dharanee', fontWeight: 'normal', icon: '💥', ttfFile: 'UN-Dharanee.ttf' },
  { id: 'UN-Disapamok', name: 'දිසාපාමොක් — Disapamok (Script)', description: 'Flowing traditional script', fontFamily: 'UN_Disapamok', fontWeight: 'normal', icon: '📜', ttfFile: 'UN-Disapamok.ttf' },
  { id: 'UN-Isiwara', name: 'ඉසිවර — Isiwara (Classical)', description: 'Classical Sinhala book style', fontFamily: 'UN_Isiwara', fontWeight: 'normal', icon: '🏛️', ttfFile: 'UN-Isiwara.ttf' },
  { id: 'UN-Gurulugomi', name: 'ගුරුළුගෝමී — Gurulugomi (Ancient)', description: 'Ancient literary palm-leaf', fontFamily: 'UN_Gurulugomi', fontWeight: 'normal', icon: '🪶', ttfFile: 'UN-Gurulugomi.ttf' },
  { id: 'UN-Arundathee', name: 'අරුන්දතී — Arundathee (Stylish)', description: 'Elegant stylish Sinhala curve', fontFamily: 'UN_Arundathee', fontWeight: 'normal', icon: '✨', ttfFile: 'UN-Arundathee.ttf' },
  { id: 'UN-Sandhyanee', name: 'සන්ධ්‍යානී — Sandhyanee (Artistic)', description: 'Artistic hand-lettered style', fontFamily: 'UN_Sandhyanee', fontWeight: 'normal', icon: '🎨', ttfFile: 'UN-Sandhyanee.ttf' },
  { id: 'UN-Samantha', name: 'සමන්ත — Samantha (Poster)', description: 'Bold poster & banner script', fontFamily: 'UN_Samantha', fontWeight: 'normal', icon: '🏷️', ttfFile: 'UN-Samantha.ttf' },
  { id: 'UN-Rashmi', name: 'රශ්මි — Rashmi (Brush)', description: 'Expressive brush stroke', fontFamily: 'UN_Rashmi', fontWeight: 'normal', icon: '🖌️', ttfFile: 'UN-Rashmi.ttf' },
  { id: 'UN-Rajantha', name: 'රජන්ත — Rajantha (Royal)', description: 'Royal Sinhala display font', fontFamily: 'UN_Rajantha', fontWeight: 'normal', icon: '👑', ttfFile: 'UN-Rajantha.ttf' },
  { id: 'UN-Bindumathi', name: 'බිඳුමතී — Bindumathi (Round)', description: 'Soft rounded artistic script', fontFamily: 'UN_Bindumathi', fontWeight: 'normal', icon: '🔵', ttfFile: 'UN-Bindumathi.ttf' },
  { id: 'UN-Basuru', name: 'බසුරු — Basuru (Modern)', description: 'Clean modern Sinhala display', fontFamily: 'UN_Basuru', fontWeight: 'normal', icon: '⚡', ttfFile: 'UN-Basuru.ttf' },
  { id: 'UN-Derana', name: 'දෙරණ — Derana (Media)', description: 'Headline & broadcast style', fontFamily: 'UN_Derana', fontWeight: 'normal', icon: '📺', ttfFile: 'UN-Derana.ttf' },
  { id: 'UN-Davasa', name: 'දවස — Davasa (Newspaper)', description: 'Vintage Sinhala newspaper', fontFamily: 'UN_Davasa', fontWeight: 'normal', icon: '📰', ttfFile: 'UN-Davasa.ttf' },
  { id: 'UN-Ganganee', name: 'ගංගානී — Ganganee (Flowing)', description: 'Smooth flowing letterforms', fontFamily: 'UN_Ganganee', fontWeight: 'normal', icon: '🌊', ttfFile: 'UN-Ganganee.ttf' },
  { id: 'UN-Imanee', name: 'ඉමානී — Imanee (Creative)', description: 'Creative Sinhala typography', fontFamily: 'UN_Imanee', fontWeight: 'normal', icon: '💫', ttfFile: 'UN-Imanee.ttf' },
  { id: 'UN-Malithi', name: 'මලිති — Malithi (Classic)', description: 'Classic Sri Lankan Malithi', fontFamily: 'UN_Malithi', fontWeight: 'normal', icon: '🌺', ttfFile: 'UN-Malithi-4.ttf' },
  { id: 'UN-Gemunu', name: 'ගැමුණු — UN Gemunu (Block)', description: 'Geometric block Sinhala', fontFamily: 'UN_Gemunu', fontWeight: 'normal', icon: '🟥', ttfFile: 'UN-Gemunu.ttf' },
  { id: 'UN-Abhaya-Bold', name: 'අභය බෝල්ඩ් — UN Abhaya Bold', description: 'Heavy Pushpananda Abhaya', fontFamily: 'UN_Abhaya_Bold', fontWeight: 'normal', icon: '🖤', ttfFile: 'UN-Abhaya-bold-2019-4-110.ttf' },
  { id: 'UN-Abhaya', name: 'අභය — UN Abhaya Classic', description: 'Classic Pushpananda Abhaya', fontFamily: 'UN_Abhaya', fontWeight: 'normal', icon: '📖', ttfFile: 'UN-Abhaya-6-110-kern.ttf' },
];

const SINHALA_FONT_LIBRARY: FontOption[] = [
  ...LOCAL_SINHALA_TTFS,
  { id: 'Tiro Sinhala', name: 'ටිරෝ — Tiro Sinhala (Palm-Leaf)', description: 'Palm-leaf manuscript calligraphy', fontFamily: 'Tiro Sinhala', fontWeight: 'normal', isItalic: true, icon: '✍️' },
  { id: 'Maname', name: 'මනමේ — Maname (Traditional)', description: 'Classic Sri Lankan literary display', fontFamily: 'Maname', fontWeight: 'normal', icon: '🎭' },
  { id: 'Yaldevi', name: 'යල්දේවි — Yaldevi (Condensed)', description: 'Modern condensed Sinhala headline', fontFamily: 'Yaldevi', fontWeight: '700', icon: '🔵' },
  { id: 'Gemunu Libre', name: 'ගැමුණු ලිබ්රේ — Gemunu Libre', description: 'Bold geometric square block letterforms', fontFamily: 'Gemunu Libre', fontWeight: '800', icon: '🟥' },
  { id: 'Stick No Bills', name: 'පෝස්ටර් — Stick No Bills (Stencil)', description: 'Colombo street poster stencil cutouts', fontFamily: 'Stick No Bills', fontWeight: '800', icon: '🏷️' },
  { id: 'Abhaya Libre', name: 'අභය ලිබ්රේ — Abhaya Libre', description: 'Classic Sri Lankan newspaper press serif', fontFamily: 'Abhaya Libre', fontWeight: '800', icon: '📰' },
  { id: 'Noto Serif Sinhala', name: 'නෝටෝ සෙරිෆ් — Editorial Serif', description: 'High-contrast formal Sinhala serif', fontFamily: 'Noto Serif Sinhala', fontWeight: '800', icon: '📖' },
  { id: 'Noto Sans Sinhala', name: 'නෝටෝ සැන්ස් — Clean UI Sans', description: 'Crisp modern sans-serif letterforms', fontFamily: 'Noto Sans Sinhala', fontWeight: '800', icon: '📱' },
];

type ShapeType = 'none' | 'pill' | 'ribbon' | 'circle' | 'hexagon' | 'shield' | 'ticket' | 'bubble' | 'burst' | 'brush';

const SHAPE_LIST: Array<{ id: ShapeType; label: string }> = [
  { id: 'none', label: 'No Shape' },
  { id: 'pill', label: 'Pill Badge' },
  { id: 'ribbon', label: 'Ribbon' },
  { id: 'circle', label: 'Circle Seal' },
  { id: 'hexagon', label: 'Hexagon' },
  { id: 'shield', label: 'Shield' },
  { id: 'ticket', label: 'Ticket' },
  { id: 'bubble', label: 'Speech' },
  { id: 'burst', label: 'Starburst' },
  { id: 'brush', label: 'Brush Bar' },
];

type EffectType =
  | 'none'
  | 'gradient'
  | 'hollow'
  | 'split'
  | 'double_stroke'
  | 'extrude3d'
  | 'shadow'
  | 'stroke'
  | 'sticker'
  | 'neon'
  | 'gold3d'
  | 'glitch'
  | 'emboss'
  | 'stamp'
  | 'twitch'
  | 'reflection'
  | 'arc'
  | 'skew'
  | 'mario'
  | 'wave';

const EFFECT_LIST: Array<{ id: EffectType; label: string }> = [
  { id: 'none', label: 'Clean' },
  { id: 'hollow', label: 'Hollow Wire' },
  { id: 'split', label: 'Split Half' },
  { id: 'double_stroke', label: 'Double Line' },
  { id: 'extrude3d', label: 'Block 3D' },
  { id: 'gradient', label: 'Gradient' },
  { id: 'shadow', label: 'Drop Shadow' },
  { id: 'stroke', label: 'Bold Outline' },
  { id: 'sticker', label: 'Sticker' },
  { id: 'neon', label: 'Neon Glow' },
  { id: 'gold3d', label: 'Gold 3D Foil' },
  { id: 'glitch', label: 'RGB Glitch' },
  { id: 'emboss', label: 'Embossed' },
  { id: 'stamp', label: 'Stamp Badge' },
  { id: 'twitch', label: 'Retro Block' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'arc', label: 'Arc Curve' },
  { id: 'wave', label: 'Wave' },
  { id: 'skew', label: 'Italic Skew' },
  { id: 'mario', label: 'Multi-Color' },
];

type CanvasPreset = 'banner' | 'square' | 'og' | 'hd';
const CANVAS_PRESETS: Record<CanvasPreset, { label: string; w: number; h: number }> = {
  banner: { label: 'Banner (800×280)', w: 800, h: 280 },
  square: { label: 'Square (1080×1080)', w: 1080, h: 1080 },
  og: { label: 'Cover (1200×630)', w: 1200, h: 630 },
  hd: { label: 'HD (1280×720)', w: 1280, h: 720 },
};

interface SavedStylePreset {
  id: string;
  text: string;
  subtitle: string;
  fontId: string;
  effect: EffectType;
  textColor: string;
  gradientEndColor: string;
  bgColor: string;
  colorMode: 'gradient' | 'solid';
}

const SAVED_PRESETS_KEY = 'adins_sinhala_studio_presets_v1';

const QUICK_PHRASES = [
  'සිංහල අකුරු',
  'ආයුබෝවන්',
  'සුභ උදෑසනක්',
  'ශ්‍රී ලංකා',
  'ස්තූතියි',
  'සුභ නව වසරක්',
];

function getSinhalaGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && (Intl as any).Segmenter) {
    const segmenter = new (Intl as any).Segmenter('si', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text)).map((s: any) => s.segment);
  }
  return text.match(/[\u0D80-\u0DFF][\u0DCA\u0DCF-\u0DF4]*/g) || text.split('');
}

export default function SinhalaFontGeneratorPage() {
  const [text, setText] = useState('සිංහල අකුරු');
  const [subtitle, setSubtitle] = useState('');
  const [selectedFontId, setSelectedFontId] = useState('UN-Alakamanda');
  const [fontSize, setFontSize] = useState(68);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [effect, setEffect] = useState<EffectType>('gradient');
  const [shape, setShape] = useState<ShapeType>('none');
  const [shapeColor, setShapeColor] = useState('#EFF6FF');
  const [colorMode, setColorMode] = useState<'gradient' | 'solid'>('gradient');
  const [textColor, setTextColor] = useState('#2563EB');
  const [gradientEndColor, setGradientEndColor] = useState('#10B981');
  const [bgColor, setBgColor] = useState('transparent');
  const [canvasPreset, setCanvasPreset] = useState<CanvasPreset>('banner');

  const [renderTick, setRenderTick] = useState(0);
  const [copiedImg, setCopiedImg] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [savedPresets, setSavedPresets] = useState<SavedStylePreset[]>([]);
  const [customFonts, setCustomFonts] = useState<FontOption[]>([]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fontUploadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    try {
      const raw = localStorage.getItem(SAVED_PRESETS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedPresets(parsed);
      }
    } catch {}

    const styleId = 'local-sinhala-ttf-fonts';
    if (!document.getElementById(styleId)) {
      const styleEl = document.createElement('style');
      styleEl.id = styleId;
      styleEl.textContent = LOCAL_SINHALA_TTFS.map(
        (f) => `@font-face { font-family: '${f.fontFamily}'; src: url('/fonts/sinhala/${f.ttfFile}') format('truetype'); font-display: swap; }`
      ).join('\n');
      document.head.appendChild(styleEl);
    }

    const linkId = 'pure-sinhala-fonts-exact';
    let link = document.getElementById(linkId) as HTMLLinkElement;
    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href =
      'https://fonts.googleapis.com/css2?family=Abhaya+Libre:wght@400;700;800&family=Gemunu+Libre:wght@400;700;800&family=Maname&family=Noto+Sans+Sinhala:wght@400;700;900&family=Noto+Serif+Sinhala:wght@400;700;900&family=Stick+No+Bills:wght@400;700;800&family=Tiro+Sinhala:ital@0;1&family=Yaldevi:wght@400;600;700&display=swap';

    document.fonts.ready.then(() => {
      setRenderTick((t) => t + 1);
    });
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const allFonts = [...customFonts, ...SINHALA_FONT_LIBRARY];
  const currentFontObj = allFonts.find((f) => f.id === selectedFontId) || SINHALA_FONT_LIBRARY[0];

  const handleUploadCustomFont = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buf = await file.arrayBuffer();
      const familyName = `Custom_${file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_')}_${Date.now()}`;
      const face = new FontFace(familyName, buf);
      await face.load();
      document.fonts.add(face);
      const newFont: FontOption = {
        id: familyName,
        name: `${file.name.replace(/\.[^.]+$/, '')} (Custom .TTF)`,
        description: 'Uploaded local Sinhala font',
        fontFamily: familyName,
        fontWeight: 'normal',
        icon: '💎',
      };
      setCustomFonts((prev) => [newFont, ...prev]);
      setSelectedFontId(familyName);
      setRenderTick((t) => t + 1);
      showToast(`Loaded custom font: ${file.name}`);
    } catch {
      showToast('Could not load font file (use .ttf, .otf, or .woff2)');
    } finally {
      e.target.value = '';
    }
  };

  useEffect(() => {
    if (typeof document !== 'undefined' && document.fonts) {
      const weight = currentFontObj.fontWeight;
      const family = currentFontObj.fontFamily;
      const italic = currentFontObj.isItalic ? 'italic ' : '';

      Promise.all([
        document.fonts.load(`${italic}${weight} ${fontSize}px "${family}"`),
        document.fonts.load(`bold ${fontSize}px "${family}"`),
        document.fonts.load(`normal ${fontSize}px "${family}"`),
      ]).then(() => {
        setRenderTick((t) => t + 1);
      });
    }
  }, [selectedFontId, fontSize, currentFontObj]);

  const generateCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w: width, h: height } = CANVAS_PRESETS[canvasPreset];
    canvas.width = width;
    canvas.height = height;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (bgColor !== 'transparent') {
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);
    }

    const weight = currentFontObj.fontWeight;
    const family = currentFontObj.fontFamily;
    const italicPrefix = currentFontObj.isItalic ? 'italic ' : '';
    const fontStr = `${italicPrefix}${weight} ${fontSize}px "${family}", "Noto Sans Sinhala", sans-serif`;

    ctx.font = fontStr;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const centerX = width / 2;
    const baseCenterY = effect === 'reflection' ? height / 2 - 28 : subtitle.trim() ? height / 2 - 18 : height / 2;

    if (rotationDeg !== 0) {
      ctx.translate(centerX, baseCenterY);
      ctx.rotate((rotationDeg * Math.PI) / 180);
      ctx.translate(-centerX, -baseCenterY);
    }

    // Draw Background Shape Behind Text
    if (shape !== 'none') {
      ctx.save();
      ctx.fillStyle = shapeColor;
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 4;
      const bw = Math.min(width - 60, Math.max(360, ctx.measureText((text || 'සිංහල අකුරු').split('\n')[0]).width + 110));
      const bh = Math.min(height - 36, fontSize * 2.1);
      const bx = centerX - bw / 2;
      const by = baseCenterY - bh / 2;

      ctx.beginPath();
      if (shape === 'pill') {
        ctx.roundRect(bx, by, bw, bh, bh / 2);
      } else if (shape === 'ribbon') {
        ctx.moveTo(bx - 24, by);
        ctx.lineTo(bx + bw + 24, by);
        ctx.lineTo(bx + bw, baseCenterY);
        ctx.lineTo(bx + bw + 24, by + bh);
        ctx.lineTo(bx - 24, by + bh);
        ctx.lineTo(bx, baseCenterY);
        ctx.closePath();
      } else if (shape === 'circle') {
        const r = Math.min(width, height) * 0.42;
        ctx.arc(centerX, baseCenterY, r, 0, Math.PI * 2);
      } else if (shape === 'hexagon') {
        const r = Math.min(width, height) * 0.44;
        for (let i = 0; i < 6; i++) {
          const ang = (Math.PI / 3) * i;
          const px = centerX + r * 1.2 * Math.cos(ang);
          const py = baseCenterY + r * 0.85 * Math.sin(ang);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (shape === 'shield') {
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw, by + bh * 0.6);
        ctx.quadraticCurveTo(centerX, by + bh + 28, bx, by + bh * 0.6);
        ctx.closePath();
      } else if (shape === 'ticket') {
        ctx.roundRect(bx, by, bw, bh, 14);
      } else if (shape === 'bubble') {
        ctx.roundRect(bx, by, bw, bh, 24);
        ctx.moveTo(centerX - 18, by + bh);
        ctx.lineTo(centerX, by + bh + 24);
        ctx.lineTo(centerX + 18, by + bh);
      } else if (shape === 'burst') {
        const outer = Math.min(width, height) * 0.46;
        const inner = outer * 0.78;
        for (let i = 0; i < 24; i++) {
          const rad = i % 2 === 0 ? outer : inner;
          const ang = (Math.PI / 12) * i;
          const px = centerX + rad * 1.35 * Math.cos(ang);
          const py = baseCenterY + rad * 0.9 * Math.sin(ang);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (shape === 'brush') {
        ctx.roundRect(bx - 16, by + 6, bw + 32, bh - 12, 18);
      }
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const getFillStyle = () => {
      if (colorMode === 'gradient' || effect === 'gradient') {
        const grad = ctx.createLinearGradient(centerX - 200, baseCenterY - 30, centerX + 200, baseCenterY + 30);
        grad.addColorStop(0, textColor);
        grad.addColorStop(1, gradientEndColor);
        return grad;
      }
      return textColor;
    };

    const lines = (text || 'සිංහල අකුරු').split('\n');
    const lineStep = fontSize * 1.25;
    const startY = baseCenterY - ((lines.length - 1) * lineStep) / 2;

    const drawLines = (drawFn: (lineText: string, y: number) => void) => {
      lines.forEach((l, i) => drawFn(l, startY + i * lineStep));
    };

    if (effect === 'none' || effect === 'gradient') {
      ctx.fillStyle = getFillStyle();
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'hollow') {
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = textColor;
      ctx.lineJoin = 'round';
      drawLines((l, y) => ctx.strokeText(l, centerX, y));
    } else if (effect === 'split') {
      drawLines((l, y) => {
        const halfGrad = ctx.createLinearGradient(0, y - fontSize * 0.4, 0, y + fontSize * 0.4);
        halfGrad.addColorStop(0, textColor);
        halfGrad.addColorStop(0.49, textColor);
        halfGrad.addColorStop(0.51, gradientEndColor);
        halfGrad.addColorStop(1, gradientEndColor);
        ctx.fillStyle = halfGrad;
        ctx.fillText(l, centerX, y);
        ctx.lineWidth = 2;
        ctx.strokeStyle = textColor;
        ctx.strokeText(l, centerX, y);
      });
    } else if (effect === 'double_stroke') {
      drawLines((l, y) => {
        ctx.lineWidth = 10;
        ctx.strokeStyle = textColor;
        ctx.lineJoin = 'round';
        ctx.strokeText(l, centerX, y);
        ctx.lineWidth = 5;
        ctx.strokeStyle = bgColor === 'transparent' ? '#FFFFFF' : bgColor;
        ctx.strokeText(l, centerX, y);
        ctx.fillStyle = gradientEndColor;
        ctx.fillText(l, centerX, y);
      });
    } else if (effect === 'extrude3d') {
      for (let d = 10; d >= 1; d--) {
        ctx.fillStyle = gradientEndColor;
        drawLines((l, y) => ctx.fillText(l, centerX + d * 0.9, y + d * 0.9));
      }
      ctx.fillStyle = textColor;
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'shadow') {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = 6;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = getFillStyle();
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'stroke') {
      ctx.lineWidth = 8;
      ctx.strokeStyle = colorMode === 'gradient' ? gradientEndColor : '#0F172A';
      ctx.lineJoin = 'round';
      drawLines((l, y) => {
        ctx.strokeText(l, centerX, y);
        ctx.fillStyle = textColor;
        ctx.fillText(l, centerX, y);
      });
    } else if (effect === 'sticker') {
      drawLines((l, y) => {
        ctx.lineWidth = 16;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineJoin = 'round';
        ctx.strokeText(l, centerX, y);
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(0,0,0,0.16)';
        ctx.strokeText(l, centerX, y);
        ctx.fillStyle = getFillStyle();
        ctx.fillText(l, centerX, y);
      });
    } else if (effect === 'neon') {
      ctx.shadowColor = textColor;
      ctx.shadowBlur = 24;
      ctx.fillStyle = '#FFFFFF';
      drawLines((l, y) => {
        ctx.fillText(l, centerX, y);
        ctx.strokeStyle = textColor;
        ctx.lineWidth = 2;
        ctx.strokeText(l, centerX, y);
      });
    } else if (effect === 'gold3d') {
      for (let d = 8; d >= 1; d--) {
        ctx.fillStyle = '#78350F';
        drawLines((l, y) => ctx.fillText(l, centerX + d * 0.8, y + d * 0.8));
      }
      const goldGrad = ctx.createLinearGradient(0, baseCenterY - fontSize / 2, 0, baseCenterY + fontSize / 2);
      goldGrad.addColorStop(0, '#FEF08A');
      goldGrad.addColorStop(0.5, '#F59E0B');
      goldGrad.addColorStop(1, '#B45309');
      ctx.fillStyle = goldGrad;
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'glitch') {
      drawLines((l, y) => {
        ctx.fillStyle = 'rgba(6, 182, 212, 0.8)';
        ctx.fillText(l, centerX - 4, y - 2);
        ctx.fillStyle = 'rgba(236, 72, 153, 0.8)';
        ctx.fillText(l, centerX + 4, y + 2);
        ctx.fillStyle = getFillStyle();
        ctx.fillText(l, centerX, y);
      });
    } else if (effect === 'emboss') {
      drawLines((l, y) => {
        ctx.fillStyle = 'rgba(255,255,255,0.75)';
        ctx.fillText(l, centerX - 2, y - 2);
        ctx.fillStyle = 'rgba(15,23,42,0.5)';
        ctx.fillText(l, centerX + 2, y + 2);
        ctx.fillStyle = getFillStyle();
        ctx.fillText(l, centerX, y);
      });
    } else if (effect === 'stamp') {
      const boxW = Math.min(width - 80, Math.max(300, ctx.measureText(lines[0] || '').width + 72));
      const boxH = lines.length * lineStep + 40;
      ctx.strokeStyle = textColor;
      ctx.lineWidth = 6;
      ctx.strokeRect(centerX - boxW / 2, baseCenterY - boxH / 2, boxW, boxH);
      ctx.lineWidth = 2;
      ctx.strokeRect(centerX - boxW / 2 + 8, baseCenterY - boxH / 2 + 8, boxW - 16, boxH - 16);
      ctx.fillStyle = textColor;
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'twitch') {
      for (let depth = 10; depth >= 1; depth--) {
        ctx.fillStyle = depth % 2 === 0 ? '#10B981' : '#3B82F6';
        drawLines((l, y) => ctx.fillText(l, centerX - depth, y + depth));
      }
      ctx.fillStyle = getFillStyle();
      drawLines((l, y) => ctx.fillText(l, centerX, y));
    } else if (effect === 'reflection') {
      ctx.fillStyle = getFillStyle();
      drawLines((l, y) => ctx.fillText(l, centerX, y));
      ctx.save();
      ctx.translate(0, baseCenterY * 2 + 16);
      ctx.scale(1, -1);
      const alphaGrad = ctx.createLinearGradient(0, baseCenterY, 0, baseCenterY + 60);
      alphaGrad.addColorStop(0, 'rgba(148, 163, 184, 0.35)');
      alphaGrad.addColorStop(1, 'rgba(148, 163, 184, 0.0)');
      ctx.fillStyle = alphaGrad;
      drawLines((l, y) => ctx.fillText(l, centerX, y));
      ctx.restore();
    } else if (effect === 'skew') {
      ctx.save();
      ctx.transform(1, 0, -0.28, 1, centerX * 0.28, 0);
      ctx.fillStyle = getFillStyle();
      drawLines((l, y) => ctx.fillText(l, centerX, y));
      ctx.restore();
    } else if (effect === 'mario') {
      const marioColors = ['#EA4335', '#4285F4', '#FBBC05', '#34A853', '#FF6D00', '#46BDC6', '#7B1FA2'];
      drawLines((l, y) => {
        const graphemes = getSinhalaGraphemes(l);
        ctx.textAlign = 'left';
        const widths = graphemes.map((char) => ctx.measureText(char).width);
        const totalWidth = widths.reduce((a, b) => a + b, 0);
        let currentX = centerX - totalWidth / 2;
        graphemes.forEach((char, idx) => {
          ctx.fillStyle = marioColors[idx % marioColors.length];
          ctx.fillText(char, currentX, y);
          currentX += widths[idx];
        });
        ctx.textAlign = 'center';
      });
    } else if (effect === 'arc' || effect === 'wave') {
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');
      if (offCtx) {
        offCtx.font = fontStr;
        offCtx.textAlign = 'center';
        offCtx.textBaseline = 'middle';
        offCtx.fillStyle = getFillStyle();
        drawLines((l, y) => offCtx.fillText(l, centerX, y));

        const sliceWidth = 2;
        const totalSlices = Math.ceil(width / sliceWidth);
        for (let i = 0; i < totalSlices; i++) {
          const sx = i * sliceWidth;
          const progress = sx / width;
          const offsetY =
            effect === 'arc'
              ? Math.sin(progress * Math.PI) * -35 + 20
              : Math.sin(progress * Math.PI * 3) * 18;
          ctx.drawImage(offscreen, sx, 0, sliceWidth, height, sx, offsetY, sliceWidth, height);
        }
      }
    }

    if (subtitle.trim()) {
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      ctx.font = `600 ${Math.max(16, Math.round(fontSize * 0.34))}px "Noto Sans Sinhala", Inter, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.fillText(subtitle.trim(), centerX, baseCenterY + ((lines.length - 1) * lineStep) / 2 + fontSize * 0.72);
    }
  };

  useEffect(() => {
    generateCanvas();
  }, [text, subtitle, selectedFontId, fontSize, rotationDeg, effect, shape, shapeColor, textColor, gradientEndColor, colorMode, bgColor, canvasPreset, renderTick]);

  const downloadImage = (format: 'png' | 'jpg') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let url = '';
    if (format === 'jpg') {
      const temp = document.createElement('canvas');
      temp.width = canvas.width;
      temp.height = canvas.height;
      const tCtx = temp.getContext('2d');
      if (tCtx) {
        tCtx.fillStyle = bgColor === 'transparent' ? '#FFFFFF' : bgColor;
        tCtx.fillRect(0, 0, temp.width, temp.height);
        tCtx.drawImage(canvas, 0, 0);
        url = temp.toDataURL('image/jpeg', 0.94);
      }
    } else {
      url = canvas.toDataURL('image/png');
    }
    const link = document.createElement('a');
    link.href = url;
    link.download = `sinhala-art-${selectedFontId.toLowerCase().replace(/\s+/g, '-')}.${format}`;
    link.click();
    showToast(`Downloaded .${format.toUpperCase()}`);
  };

  const handleExportPdf = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage([842, 595]); // A4 Landscape
      const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
      const pngBytes = await fetch(canvas.toDataURL('image/png')).then((r) => r.arrayBuffer());
      const embedded = await pdfDoc.embedPng(pngBytes);

      const maxW = 740;
      const maxH = 480;
      const scale = Math.min(maxW / canvas.width, maxH / canvas.height);
      const w = canvas.width * scale;
      const h = canvas.height * scale;

      page.drawText(`Sinhala Studio — ${currentFontObj.fontFamily}`, {
        x: 40,
        y: 555,
        size: 12,
        font: boldFont,
        color: rgb(0.35, 0.4, 0.48),
      });
      page.drawImage(embedded, {
        x: (842 - w) / 2,
        y: (595 - h) / 2,
        width: w,
        height: h,
      });

      const out = await pdfDoc.save();
      const blob = new Blob([new Uint8Array(out)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sinhala-typography-${Date.now()}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported .PDF');
    } catch {
      showToast('Could not export PDF');
    }
  };

  const copyImageToClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      canvas.toBlob(async (blob) => {
        if (blob && typeof ClipboardItem !== 'undefined') {
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          setCopiedImg(true);
          setTimeout(() => setCopiedImg(false), 1800);
          showToast('Image copied to clipboard');
        }
      });
    } catch {
      showToast('Use Download PNG in this browser');
    }
  };

  const handleSavePreset = () => {
    const item: SavedStylePreset = {
      id: `st-${Date.now()}`,
      text,
      subtitle,
      fontId: selectedFontId,
      effect,
      textColor,
      gradientEndColor,
      bgColor,
      colorMode,
    };
    const next = [item, ...savedPresets].slice(0, 15);
    setSavedPresets(next);
    try {
      localStorage.setItem(SAVED_PRESETS_KEY, JSON.stringify(next));
      showToast('Saved style locally');
    } catch {}
  };

  return (
    <div className="fixed inset-0 z-[90] w-full h-[100dvh] overflow-hidden flex flex-col bg-[#F3F5F8] dark:bg-[#0B0F17] text-[#0F172A] dark:text-slate-100 transition-colors">
      <input ref={fontUploadRef} type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={handleUploadCustomFont} />
      {/* TOP BAR */}
      <header className="h-[52px] shrink-0 bg-white dark:bg-[#111827] border-b border-[#E5E7EB] dark:border-slate-800 px-3 sm:px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/tools"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 hover:bg-[#EFF6FF] dark:hover:bg-slate-700 text-[12px] font-semibold shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to Tools</span>
            <span className="sm:hidden">Tools</span>
          </Link>
          <div className="min-w-0">
            <div className="text-[14px] font-bold truncate flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#2563EB] shrink-0" />
              Sinhala Font &amp; Text Image Studio
            </div>
            <div className="text-[11px] text-[#94A3B8] truncate">{allFonts.length} Sinhala Fonts • 20 Styles • 10 Shapes</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <button type="button" onClick={handleSavePreset} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold cursor-pointer">
            <Save className="w-3.5 h-3.5 text-emerald-500" /> <span className="hidden sm:inline">Save Style</span>
          </button>

          <button type="button" onClick={copyImageToClipboard} className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold cursor-pointer">
            {copiedImg ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedImg ? 'Copied' : 'Copy Image'}
          </button>

          <button type="button" onClick={() => downloadImage('jpg')} className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold cursor-pointer">
            .JPG
          </button>

          <button type="button" onClick={handleExportPdf} className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold text-rose-500 cursor-pointer">
            <FileText className="w-3.5 h-3.5" /> .PDF
          </button>

          <button type="button" onClick={() => downloadImage('png')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-sm">
            <Download className="w-3.5 h-3.5" /> Download .PNG
          </button>
        </div>
      </header>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* LEFT FONT RAIL */}
        <aside className={`hidden md:flex shrink-0 bg-white dark:bg-[#111827] border-r border-[#E5E7EB] dark:border-slate-800 hidden md:flex flex-col transition-all duration-200 ${railCollapsed ? 'w-[44px]' : 'w-[260px]'}`}>
          {railCollapsed ? (
            <div className="flex flex-col items-center py-3">
              <button type="button" onClick={() => setRailCollapsed(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <div className="px-3 py-2.5 border-b border-[#E5E7EB] dark:border-slate-800 flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Sinhala Fonts ({allFonts.length})
                </span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => fontUploadRef.current?.click()} title="Upload custom .TTF/.OTF Sinhala font" className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400 text-[10px] font-bold cursor-pointer">
                    <Upload className="w-3 h-3" /> .TTF
                  </button>
                  <button type="button" onClick={() => setRailCollapsed(true)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                    <PanelLeftClose className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
                {allFonts.map((f) => {
                  const active = f.id === selectedFontId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFontId(f.id)}
                      className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#EFF6FF] dark:bg-blue-600/20 border-[#2563EB]/40'
                          : 'bg-[#F8FAFC] dark:bg-slate-800/60 border-transparent hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="truncate">{f.icon} {f.name}</span>
                      </div>
                      <div
                        className="mt-1 text-base truncate opacity-85"
                        style={{
                          fontFamily: `"${f.fontFamily}", "Noto Sans Sinhala", sans-serif`,
                          fontWeight: f.fontWeight,
                          fontStyle: f.isItalic ? 'italic' : 'normal',
                        }}
                      >
                        {text.split('\n')[0] || 'සිංහල අකුරු'}
                      </div>
                    </button>
                  );
                })}
              </div>

              {savedPresets.length > 0 && (
                <div className="p-2.5 border-t border-[#E5E7EB] dark:border-slate-800 max-h-40 overflow-y-auto space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Saved Styles</div>
                  {savedPresets.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setText(p.text);
                        setSubtitle(p.subtitle);
                        setSelectedFontId(p.fontId);
                        setEffect(p.effect);
                        setTextColor(p.textColor);
                        setGradientEndColor(p.gradientEndColor);
                        setBgColor(p.bgColor);
                        setColorMode(p.colorMode);
                        showToast('Loaded saved style');
                      }}
                      className="px-2 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 text-xs flex items-center justify-between gap-1 cursor-pointer hover:border hover:border-[#2563EB]"
                    >
                      <span className="truncate font-semibold">{p.text}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const next = savedPresets.filter((s) => s.id !== p.id);
                          setSavedPresets(next);
                          localStorage.setItem(SAVED_PRESETS_KEY, JSON.stringify(next));
                        }}
                        className="text-rose-500 p-0.5 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </aside>

        {/* CENTER & RIGHT STUDIO */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 min-w-0">
          {toastMsg && (
            <div className="fixed top-20 right-6 z-50 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold shadow-xl flex items-center gap-2 border border-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              {toastMsg}
            </div>
          )}

          {/* Live Canvas Preview Desk */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Typography Canvas</span>
                <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] dark:bg-blue-600/20 text-[#2563EB] dark:text-blue-400 text-[10px] font-bold">
                  {currentFontObj.fontFamily}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={canvasPreset}
                  onChange={(e) => setCanvasPreset(e.target.value as CanvasPreset)}
                  className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold outline-none"
                >
                  {Object.entries(CANVAS_PRESETS).map(([k, v]) => (
                    <option key={k} value={k}>{v.label}</option>
                  ))}
                </select>
                <button type="button" onClick={() => window.print()} className="p-1.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 cursor-pointer" title="Print">
                  <Printer className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div
              className="rounded-2xl border border-[#E5E7EB] dark:border-slate-700 p-4 flex items-center justify-center overflow-hidden"
              style={{
                backgroundColor: isDark ? '#0B0F17' : '#F3F5F8',
                backgroundImage:
                  bgColor === 'transparent'
                    ? isDark
                      ? 'radial-gradient(#1E293B 1.25px, transparent 1.25px)'
                      : 'radial-gradient(#CBD5E1 1.25px, transparent 1.25px)'
                    : undefined,
                backgroundSize: '16px 16px',
              }}
            >
              <canvas ref={canvasRef} className="max-w-full max-h-[300px] w-auto h-auto rounded-lg shadow-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Text & Quick Phrases */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-[#2563EB]" /> 1. Sinhala Text &amp; Subtitle
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(text).catch(() => {});
                    setCopiedText(true);
                    setTimeout(() => setCopiedText(false), 1600);
                  }}
                  className="text-[11px] font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  {copiedText ? 'Text Copied!' : 'Copy Unicode Text'}
                </button>
              </div>

              <textarea
                rows={2}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="සිංහල අකුරු ටයිප් කරන්න..."
                className="w-full p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-base outline-none"
              />

              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Optional subtitle / English tagline..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs outline-none"
              />

              <div className="flex flex-wrap gap-1.5">
                {QUICK_PHRASES.map((ph) => (
                  <button
                    key={ph}
                    type="button"
                    onClick={() => setText(ph)}
                    className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-xs font-medium hover:border-[#2563EB] cursor-pointer"
                  >
                    {ph}
                  </button>
                ))}
              </div>

              {/* Mobile Font Selector */}
              <div className="md:hidden">
                <label className="block text-xs font-semibold text-slate-500 mb-1">Sinhala Font</label>
                <select
                  value={selectedFontId}
                  onChange={(e) => setSelectedFontId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-xs font-semibold outline-none"
                >
                  {allFonts.map((f) => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Styles, Colors & Effects */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-[#E5E7EB] dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-[#2563EB]" /> 2. Effects, Colors &amp; Size
              </h2>

              <div className="grid grid-cols-4 gap-1.5">
                {EFFECT_LIST.map((ef) => (
                  <button
                    key={ef.id}
                    type="button"
                    onClick={() => setEffect(ef.id)}
                    className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all truncate ${
                      effect === ef.id
                        ? 'bg-[#2563EB] text-white border-[#2563EB]'
                        : 'bg-[#F8FAFC] dark:bg-slate-800 border-[#E5E7EB] dark:border-slate-700 hover:border-[#2563EB]'
                    }`}
                  >
                    {ef.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">Background Shape</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400">Shape Fill</span>
                    <input type="color" value={shapeColor} onChange={(e) => setShapeColor(e.target.value)} className="w-6 h-6 rounded cursor-pointer border border-[#CBD5E1] dark:border-slate-700 bg-transparent" />
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {SHAPE_LIST.map((sh) => (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() => setShape(sh.id)}
                      className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer transition-all truncate ${
                        shape === sh.id
                          ? 'bg-[#10B981] text-white border-[#10B981]'
                          : 'bg-[#F8FAFC] dark:bg-slate-800 border-[#E5E7EB] dark:border-slate-700 hover:border-[#10B981]'
                      }`}
                    >
                      {sh.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-500 mb-1">Primary Color</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-[#CBD5E1] dark:border-slate-700 bg-transparent" />
                    <span className="font-mono text-[11px]">{textColor}</span>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1">Gradient End</label>
                  <div className="flex items-center gap-2">
                    <input type="color" value={gradientEndColor} onChange={(e) => { setGradientEndColor(e.target.value); setColorMode('gradient'); }} className="w-8 h-8 rounded cursor-pointer border border-[#CBD5E1] dark:border-slate-700 bg-transparent" />
                    <button type="button" onClick={() => setColorMode((m) => (m === 'gradient' ? 'solid' : 'gradient'))} className="px-2 py-1 rounded bg-[#F8FAFC] dark:bg-slate-800 border border-[#CBD5E1] dark:border-slate-700 text-[10px] font-bold cursor-pointer">
                      {colorMode === 'gradient' ? 'Grad' : 'Solid'}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-500 mb-1">Background</label>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => setBgColor('transparent')} className={`px-2 py-1 rounded text-[10px] font-bold border cursor-pointer ${bgColor === 'transparent' ? 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB]' : 'border-[#CBD5E1]'}`}>
                      None
                    </button>
                    <input type="color" value={bgColor === 'transparent' ? '#ffffff' : bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer border border-[#CBD5E1] dark:border-slate-700 bg-transparent" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                <div>
                  <div className="flex justify-between font-semibold text-slate-500 mb-1">
                    <span>Font Size</span>
                    <span className="tabular-nums">{fontSize}px</span>
                  </div>
                  <input type="range" min={28} max={130} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-[#2563EB]" />
                </div>
                <div>
                  <div className="flex justify-between font-semibold text-slate-500 mb-1">
                    <span className="flex items-center gap-1"><RotateCw className="w-3 h-3" /> Tilt</span>
                    <span className="tabular-nums">{rotationDeg}°</span>
                  </div>
                  <input type="range" min={-15} max={15} value={rotationDeg} onChange={(e) => setRotationDeg(Number(e.target.value))} className="w-full accent-[#2563EB]" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Copyright (c) 2026 Isuru Sameera (https://adins.lk)
