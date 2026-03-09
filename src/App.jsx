import { useState, useRef, useEffect } from 'react';
import { Camera, Copy, CheckCircle, Download, FileText, Info, Wand2, MonitorPlay, Sparkles, UploadCloud } from 'lucide-react';

export default function App() {
  const [image, setImage] = useState(null);

  // States
  const [goal, setGoal] = useState('LinkedIn Headshot');
  const [wardrobe, setWardrobe] = useState('Business suit');
  const [background, setBackground] = useState('Neutral studio gray');
  const [lighting, setLighting] = useState('Soft studio light');
  const [framing, setFraming] = useState('Tight headshot');
  const [retouch, setRetouch] = useState('Natural professional');
  const [outputStyle, setOutputStyle] = useState('Ultra-realistic');

  const [copiedMaster, setCopiedMaster] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);
  const [viewMode, setViewMode] = useState('text');

  const fileInputRef = useRef(null);

  // Computed Strings
  const generatedPrompt = goal === 'Vintage Photo Restoration'
    ? `Restore this old photo to its original pristine condition while strictly preserving the authentic facial structure, identity, exact facial proportions, and original character of the person. Remove all scratches, dust, tears, and discoloration. Enhance the clarity and sharpness without making it look like a modern AI painting. Do not alter the natural skin texture, hairline, or eye shape.

Wardrobe: ${wardrobe}
Background: ${background}
Lighting: ${lighting}
Framing: ${framing}
Retouch level: ${retouch}
Style: ${outputStyle}

The final result should look like a flawless, high-resolution restoration of the original historical photograph. Ultra-realistic, historically accurate, detailed, polished.`
    : `Transform this selfie into a high-end professional portrait while preserving the exact facial structure, identity, skin tone, and hairstyle of the original person. Do not alter facial proportions, hairline, or facial features. Enhance the image with professional studio lighting, subtle skin retouching with natural texture preserved, sharp focus, balanced color grading, and premium portrait composition.

Wardrobe: ${wardrobe}
Background: ${background}
Lighting: ${lighting}
Framing: ${framing}
Retouch level: ${retouch}
Style: ${outputStyle}

The final result should look like a top-tier portrait photographed by a professional photographer for ${goal}. Ultra-realistic, high-resolution, detailed, polished, professional.`;

  const negativePrompt = goal === 'Vintage Photo Restoration'
    ? "face distortion, altered facial structure, changed identity, warped eyes, changed hairline, modern artifacts, unnatural skin, plastic skin, over-smoothed face, cartoon effect, stylized illustration, low detail, blur, AI artifacts, asymmetrical eyes, facial shift, colorization errors, unrealistic modern clothing"
    : "face distortion, altered facial structure, changed identity, warped eyes, changed hairline, extra teeth, unnatural skin, plastic skin, over-smoothed face, cartoon effect, stylized illustration, low detail, blur, AI artifacts, asymmetrical eyes, facial shift";

  const jsonPayload = {
    task: "portrait_generation",
    goal: goal,
    image_reference: image ? "provided" : "none",
    parameters: {
      wardrobe,
      background,
      lighting,
      framing,
      retouch,
      style: outputStyle
    },
    prompts: {
      master_prompt: generatedPrompt,
      negative_prompt: negativePrompt
    }
  };

  const tools = [
    { name: 'Remini AI', desc: 'Best for quick professional headshots', url: 'https://remini.ai' },
    { name: 'Aragon AI', desc: 'Designed specifically for business headshots', url: 'https://aragon.ai' },
    { name: 'PhotoAI', desc: 'Strong customization for lighting and background', url: 'https://photoai.com' },
    { name: 'Canva Magic Media', desc: 'Easy prompt-based editing', url: 'https://canva.com' },
    { name: 'Leonardo AI', desc: 'Best Image-to-Image for creative control', url: 'https://leonardo.ai' }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const copyToClipboard = (text, setCopiedState) => {
    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  const downloadText = (filename, content) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-purple-500/30">

      {/* Header */}
      <header className="fixed top-0 inset-x-0 h-16 glass-panel z-50 flex items-center px-6 lg:px-10 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <Camera className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold tracking-tight text-white/90">Pro Portrait Builder</span>
        </div>
        <div className="ml-auto text-xs font-medium text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 hidden sm:block">
          Creative Intelligence Tool v1.0
        </div>
      </header>

      <main className="pt-24 pb-12 px-4 lg:px-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12">

        {/* LEFT COLUMN: Controls & Inputs */}
        <div className="flex-1 space-y-8">

          {/* SECTION 1: HERO */}
          <section className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
              Turn Your Selfie Into a Professional Portrait
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              Generate premium identity-preserving prompts for AI portrait tools in seconds.
            </p>
            <div className="flex gap-4 pt-2">
              <button
                onClick={() => document.getElementById('image-upload').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2.5 rounded-full bg-white text-black font-medium hover:bg-gray-100 transition-colors">
                Build My Prompt
              </button>
              <button
                onClick={() => document.getElementById('recommended-tools').scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors">
                View Recommended Tools
              </button>
            </div>
          </section>

          {/* SECTION 2: SELFIE UPLOAD */}
          <section id="image-upload" className="glass-panel rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-semibold mb-2 text-white">1. Source Image</h2>
            <p className="text-sm text-gray-400 mb-6">Upload an image. We won't store it, it's just for reference.</p>

            <div
              onClick={() => fileInputRef.current.click()}
              className="relative border-2 border-dashed border-white/10 rounded-xl p-8 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all text-center cursor-pointer overflow-hidden group">
              {image ? (
                <div className="relative">
                  <img src={image} alt="Selfie Preview" className="mx-auto max-h-48 object-cover rounded-lg" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                    <span className="text-white font-medium">Change Image</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <UploadCloud className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="text-gray-300 font-medium">Drag & drop your selfie here</div>
                  <div className="text-xs text-gray-500">JPG, JPEG, PNG up to 10MB</div>
                </div>
              )}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                className="hidden"
                accept="image/png, image/jpeg, image/jpg"
              />
            </div>

            <div className="mt-4 flex items-start gap-3 bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-sm text-blue-200/80">
                <strong className="text-blue-300">Tip:</strong> Best results come from selfies where the face fills 60–70% of the frame, with good lighting and minimal obstructions.
              </p>
            </div>
          </section>

          {/* SECTION 3: PORTRAIT GOAL SELECTOR */}
          <section className="glass-panel rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-semibold mb-6 text-white">2. Portrait Goal</h2>
            <div className="flex flex-wrap gap-2">
              {['LinkedIn Headshot', 'Speaker / Author Bio', 'Business Website', 'Social Media Professional Post', 'Corporate Executive Portrait', 'Creative Editorial Portrait', 'Vintage Photo Restoration'].map(g => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${goal === g
                    ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </section>

          {/* SECTION 4: STYLE CONTROLS */}
          <section className="glass-panel rounded-2xl p-6 lg:p-8">
            <h2 className="text-xl font-semibold mb-6 text-white">3. Styling Options</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectGroup label="Wardrobe" value={wardrobe} setValue={setWardrobe} options={['Business suit', 'Blazer and shirt', 'Smart casual', 'Elegant formal', 'Creator / modern professional']} />
              <SelectGroup label="Background" value={background} setValue={setBackground} options={['Neutral studio gray', 'Soft beige studio', 'Office blur', 'Luxury dark backdrop', 'Clean white background']} />
              <SelectGroup label="Lighting" value={lighting} setValue={setLighting} options={['Soft studio light', 'Editorial magazine lighting', 'Natural window light', 'Cinematic lighting']} />
              <SelectGroup label="Framing" value={framing} setValue={setFraming} options={['Tight headshot', 'Chest-up portrait', 'Half-body portrait']} />
              <SelectGroup label="Retouch Level" value={retouch} setValue={setRetouch} options={['Minimal', 'Natural professional', 'Premium polished']} />
              <SelectGroup label="Output Style" value={outputStyle} setValue={setOutputStyle} options={['Ultra-realistic', 'Magazine editorial', 'Corporate luxury', 'Clean LinkedIn style']} />
            </div>
          </section>

          {/* SECTION 5: BEST RESULTS TIPS */}
          <section className="border border-white/10 rounded-2xl p-6 lg:p-8 bg-gradient-to-br from-white/5 to-transparent">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <h2 className="text-lg font-semibold text-white">Best Practices</h2>
            </div>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2"><span className="text-purple-400">•</span> Avoid sunglasses, heavy shadows, and cluttered backgrounds</li>
              <li className="flex items-start gap-2"><span className="text-purple-400">•</span> Use a clear image with decent lighting</li>
              <li className="flex items-start gap-2"><span className="text-purple-400">•</span> Image-to-image mode works better than text-only generation for identity preservation</li>
              <li className="flex items-start gap-2"><span className="text-purple-400">•</span> If the result changes your face too much, lower the style intensity and strengthen identity wording</li>
            </ul>
          </section>

        </div>

        {/* RIGHT COLUMN: Results & Recommendations (Sticky) */}
        <div className="lg:w-[450px] space-y-6">
          <div className="sticky top-24 space-y-6">

            {/* VIEW MODE TOGGLE */}
            <div className="flex justify-center mb-4">
              <div className="bg-white/5 p-1 rounded-lg flex gap-1 border border-white/10">
                <button
                  onClick={() => setViewMode('text')}
                  className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'text' ? 'bg-purple-500 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
                >
                  Prompt Text
                </button>
                <button
                  onClick={() => setViewMode('json')}
                  className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all ${viewMode === 'json' ? 'bg-purple-500 text-white shadow-md' : 'text-gray-400 hover:text-white'}`}
                >
                  JSON Payload
                </button>
              </div>
            </div>

            {viewMode === 'text' ? (
              <>
                {/* SECTION 6: MASTER PROMPT */}
                <div className="glass-panel rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl shadow-purple-500/10">
                  <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wand2 className="w-4 h-4 text-purple-400" />
                      <span className="text-sm font-semibold text-white">Generated Master Prompt</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(generatedPrompt, setCopiedMaster)}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      {copiedMaster ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedMaster ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="p-4 bg-black/40">
                    <p className="text-sm text-gray-300 font-mono leading-relaxed whitespace-pre-wrap">
                      {generatedPrompt}
                    </p>
                  </div>
                </div>

                {/* SECTION 7: NEGATIVE PROMPT */}
                <div className="glass-panel rounded-2xl overflow-hidden">
                  <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-400"></span>
                      <span className="text-sm font-semibold text-white">Negative Prompt</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(negativePrompt, setCopiedNegative)}
                      className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                    >
                      {copiedNegative ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedNegative ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="p-4 bg-black/40">
                    <p className="text-sm text-gray-400 font-mono leading-relaxed">
                      {negativePrompt}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="glass-panel rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-blue-500/10">
                <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-white">JSON API Payload</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(jsonPayload, null, 2), setCopiedMaster)}
                    className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    {copiedMaster ? <CheckCircle className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedMaster ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="p-4 bg-black/40 h-[300px] overflow-y-auto custom-scrollbar">
                  <pre className="text-xs text-blue-300 font-mono leading-relaxed">
                    {JSON.stringify(jsonPayload, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            {/* SECTION 9: COPY + EXPORT FEATURES */}
            <div className={`grid gap-3 ${viewMode === 'json' ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {viewMode === 'text' && (
                <button
                  onClick={() => copyToClipboard(generatedPrompt, setCopiedMaster)}
                  className="glass-panel subtle-hover py-3 rounded-xl flex flex-col items-center justify-center gap-2 border border-white/10 hover:bg-white/5 transition-all text-sm font-medium text-gray-300">
                  <Copy className="w-4 h-4" /> Copy
                </button>
              )}
              <button
                onClick={() => downloadText('pro-portrait-prompt.txt', `MASTER PROMPT:\n${generatedPrompt}\n\nNEGATIVE PROMPT:\n${negativePrompt}`)}
                className="glass-panel subtle-hover py-3 rounded-xl flex flex-col items-center justify-center gap-2 border border-white/10 hover:bg-white/5 transition-all text-sm font-medium text-gray-300">
                <Download className="w-4 h-4" /> Save TXT
              </button>
              <button
                onClick={() => downloadText('payload.json', JSON.stringify(jsonPayload, null, 2))}
                className="glass-panel subtle-hover py-3 rounded-xl flex flex-col items-center justify-center gap-2 border border-blue-500/30 hover:bg-blue-500/10 transition-all text-sm font-medium text-blue-300">
                <FileText className="w-4 h-4" /> Save JSON
              </button>
            </div>

            {/* SECTION 8: RECOMMENDED WEB APPS */}
            <div id="recommended-tools" className="glass-panel rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Recommended Match</h3>
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {tools.map((tool, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-white">{tool.name}</span>
                      <a href={tool.url} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1">
                        Open Tool
                      </a>
                    </div>
                    <p className="text-xs text-gray-400">{tool.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 10: API PLACEHOLDER */}
            <div className="text-center p-4 border border-dashed border-white/10 rounded-xl">
              <MonitorPlay className="w-5 h-5 text-gray-500 mx-auto mb-2" />
              <p className="text-xs text-gray-500">
                Direct portrait generation can be added later through API integration (Leonardo, Replicate, Stability AI).
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-12 py-8 text-center text-sm text-gray-500">
        <p>This app helps you generate better prompts for AI portrait tools.</p>
        <p>Final results depend on the source selfie and the external platform used.</p>
      </footer>
    </div>
  );
}

function SelectGroup({ label, value, setValue, options }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-300 block">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="w-full appearance-none bg-black/40 border border-white/10 text-white text-sm rounded-lg px-4 py-2.5 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all shadow-inner"
        >
          {options.map(opt => (
            <option key={opt} value={opt} className="bg-gray-900 text-white">{opt}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
        </div>
      </div>
    </div>
  );
}
