import React, { useState } from 'react';
import { FileText, User, Mail, Phone, Globe, XCircle, CheckCircle2, Loader2, Search } from 'lucide-react';

const CandidateDashboard = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [jd, setJd] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const processRecruitment = async (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (!selectedFiles.length || !jd) {
      alert("First write job description and then select files!");
      return;
    }

    setLoading(true);
    setResults([]); 
    const API_KEY = 'Bearer app-dirXFITUHNxYcXOa9JvT3iBd';

    try {
      for (const file of selectedFiles) {
        // 1. Upload File
        const fileFormData = new FormData();
        fileFormData.append('file', file);
        fileFormData.append('user', 'hr_manager_dubai');

        const uploadRes = await fetch('https://api.dify.ai/v1/files/upload', {
          method: 'POST',
          headers: { 'Authorization': API_KEY },
          body: fileFormData
        });
        const uploadData = await uploadRes.json();
        console.log(" Upload response:", uploadData);
        if (!uploadRes.ok) {
          console.error(" Upload failed:", uploadData);
          continue;
        }

        // 2. Run Workflow (Blocking Mode)
        const response = await fetch('https://api.dify.ai/v1/workflows/run', {
          method: 'POST',
          headers: { 'Authorization': API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            inputs: { 
              job_description: jd, 
              resume_file: [{ transfer_method: "local_file", upload_file_id: uploadData.id, type: "document" }] 
            },
            user: "hr_manager_dubai",
            response_mode: "blocking"
          })
        });

        const fullResponse = await response.json();
        console.log(" Full API Response:", fullResponse);
        console.log(" Dify Output Details:", fullResponse.data?.outputs);
        
        if (!response.ok) {
          console.error("❌ Workflow failed:", fullResponse);
          continue;
        }

        // 3. THE ULTIMATE DATA PICKER
        const outputs = fullResponse?.data?.outputs || {};
        console.log(" Available output keys:", Object.keys(outputs));
        console.log(" Raw outputs data:", outputs);
        
        // Check if we have any data at all
        if (Object.keys(outputs).length === 0) {
          console.error("❌ No outputs found in response");
          continue;
        }
        
        // Specially targeting your 'result' key from Dify End Node
        let rawData = outputs.result || outputs.output || Object.values(outputs)[0];
        console.log(" Selected raw data:", rawData);
        console.log(" Raw data type:", typeof rawData);
        console.log(" Raw data length:", rawData?.length || 'N/A');

        if (rawData) {
          try {
            let parsed;
            // rawData is coming as an array of JSON strings
            if (Array.isArray(rawData)) {
              parsed = rawData.map(item => {
                if (typeof item === 'string') {
                  // Clean and parse each JSON string
                  let cleanStr = item.replace(/```json/g, "").replace(/```/g, "").trim();
                  return JSON.parse(cleanStr);
                }
                return item;
              });
            } else if (typeof rawData === 'string') {
              // Single string case
              let cleanStr = rawData.replace(/```json/g, "").replace(/```/g, "").trim();
              parsed = [JSON.parse(cleanStr)];
            } else {
              parsed = [rawData];
            }

            console.log(" Parsed data:", parsed);
            console.log(" Parsed data type:", typeof parsed);
            console.log(" Parsed data length:", parsed?.length || 'N/A');

            // Sanitize and Map to UI
            const sanitized = parsed.map(item => {
              console.log(" Processing item:", item);
              // Score clean up
              let s = 0;
              const rawS = item.score || item.match_score || 0;
              s = typeof rawS === 'string' ? parseInt(rawS.replace(/[^0-9]/g, "")) : parseInt(rawS);
              console.log(" Score calculation - raw:", rawS, "processed:", s);

              const result = {
                name: item.name && item.name !== "N/A" ? item.name : file.name.split('.')[0],
                email: item.email || "N/A",
                phone: item.phone || "N/A",
                score: isNaN(s) ? 0 : s,
                verdict: item.verdict || (s > 50 ? "Shortlist" : "Reject"),
                skills: Array.isArray(item.top_skills) ? item.top_skills.join(", ") : (item.top_skills || "N/A"),
                uae: item.uae_factor || "No"
              };
              console.log(" Final result item:", result);
              return result;
            });

            setResults(prev => [...prev, ...sanitized].sort((a, b) => b.score - a.score));
            
          } catch (parseErr) {
            console.error("JSON Error:", parseErr);
          }
        }
      }
    } catch (err) {
      console.error("System Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-end border-b pb-6 border-slate-200">
          <div>
            <h1 className="text-4xl font-black text-slate-900">RECRUIT <span className="text-indigo-600">SMART AI</span></h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mt-1">Dubai Command Center</p>
          </div>
          <div className="bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold">LIVE STATUS</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <h2 className="font-bold text-slate-700 flex items-center gap-2"><FileText size={18}/> Job Description</h2>
            <textarea 
              className="w-full h-80 p-5 rounded-3xl shadow-sm border-none focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-sm leading-relaxed" 
              placeholder="Paste Job Description here..." 
              value={jd} 
              onChange={(e) => setJd(e.target.value)}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className={`p-8 rounded-[2.5rem] bg-white shadow-xl border-2 border-dashed border-indigo-200 text-center transition-all ${!jd ? 'opacity-50 grayscale pointer-events-none' : 'hover:border-indigo-500'}`}>
              <User className="mx-auto text-indigo-200 mb-4" size={40} />
              <h3 className="text-xl font-bold text-slate-800">Ready to Scan Resumes?</h3>
              <p className="text-slate-400 text-sm mb-6">Upload PDFs to start AI matching</p>
              <label className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black cursor-pointer shadow-lg hover:bg-indigo-700 transition-all inline-block">
                {loading ? 'AI IS PROCESSING...' : 'UPLOAD FILES'}
                <input type="file" multiple className="hidden" onChange={processRecruitment} />
              </label>
            </div>

            <div className="space-y-4">
              {results.map((c, i) => (
                <div key={i} className={`bg-white p-6 rounded-[2rem] shadow-md border-l-[12px] animate-in fade-in slide-in-from-bottom-4 duration-500 ${c.score > 60 ? 'border-emerald-500' : 'border-rose-500'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="font-black text-2xl text-slate-800 uppercase tracking-tight">{c.name}</h2>
                      <div className="flex flex-wrap gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">
                        <span className="flex items-center gap-1 text-indigo-500"><Mail size={12}/> {c.email}</span>
                        <span className="flex items-center gap-1 text-slate-500"><Phone size={12}/> {c.phone}</span>
                        <span className="flex items-center gap-1 bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded">UAE Resident: {c.uae}</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center min-w-[100px]">
                      <span className={`text-4xl font-black ${c.score > 60 ? 'text-emerald-500' : 'text-rose-500'}`}>{c.score}%</span>
                      <p className="text-[8px] font-black uppercase text-slate-400 tracking-tighter mt-1">{c.verdict}</p>
                    </div>
                  </div>
                  <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                    {c.skills.split(',').map((s, idx) => (
                      <span key={idx} className="bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-xl text-[9px] font-bold uppercase shadow-sm italic">{s.trim()}</span>
                    ))}
                  </div>
                </div>
              ))}
              
              {!loading && results.length === 0 && (
                <div className="text-center py-20 text-slate-300 italic">No candidates analyzed yet.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;