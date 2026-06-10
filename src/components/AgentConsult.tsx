import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, CheckCircle2, ChevronRight, HelpCircle, Calendar, Bot, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Agent {
  id: string;
  name: string;
  title: string;
  focus: string;
  avatarBg: string;
  desc: string;
  greeting: string;
  department: string;
  presetQuestions: string[];
}

interface Message {
  sender: "user" | "agent";
  text: string;
  time: string;
}

interface AgentConsultProps {
  onPreFillBooking: (service: string, notes: string) => void;
}

const CLINICAL_AGENTS: Agent[] = [
  {
    id: "raymond",
    name: "Dr. Raymond Kakonge, DDS",
    title: "Senior DDS & Restoration Chief",
    department: "General & Restorative Care",
    focus: "General dentistry, composite fillings, crowns, and digital micro-decay radiography.",
    avatarBg: "bg-[#0F9CAD]",
    desc: "Decades treating families in Kampala in pain-free premium clinical spaces. Expert in biometic dental restorations.",
    greeting: "Hello, I am Dr. Raymond. I specialize in restoring structural and cosmetic integrity to worn or decayed teeth. What toothaches, cavity questions, or routine checkup inquiries can I help you target today?",
    presetQuestions: [
      "Are mercury fillings dangerous?",
      "How do I know if I have a micro-cavity?",
      "What are composite restorations?",
      "How often should I get digital radiographs?"
    ]
  },
  {
    id: "sharon",
    name: "Dr. Sharon Namugenyi",
    title: "Periodontist & Endodontic Lead",
    department: "Preventive Care & Therapy",
    focus: "Gums bleeding, calculus tartar buildup, periodontal scaling & root canal treatments.",
    avatarBg: "bg-[#17B8C9]",
    desc: "Specialist in pulp infections and tissue restoration. Master of gentle root canal therapies.",
    greeting: "Welcome. Keeping your periodontal structures clean is critical. I can address concerns about bleeding gums, heavy tartar scaling, or explain our pain-free root canal treatment. Where is the discomfort located?",
    presetQuestions: [
      "Help, my gums bleed when flossing!",
      "Does a root canal treatment hurt?",
      "How does ultrasonic scaling work?",
      "What are the warning signs of plaque infection?"
    ]
  },
  {
    id: "allan",
    name: "Dr. Allan Musisi",
    title: "Premier Cosmetic Dentist",
    department: "Cosmetic Dentistry & Veneers",
    focus: "Porcelain veneers, medical laser teeth whitening, and smile redesign mockups.",
    avatarBg: "bg-[#0D808F]",
    desc: "Artist and reconstructive engineer. Dr. Allan designs premium visual smiles using modern dental composites.",
    greeting: "Hi, I'm Dr. Allan. My passion is crafting a highly polished, aesthetic smile that fits your facial geometry. Ask me anything about modern clear aligners, ceramic veneers, or our 45-minute laser white technology.",
    presetQuestions: [
      "Can list whitening achieve 5 shades lighter?",
      "Am I eligible for porcelain veneers?",
      "How long do clear aligners take?",
      "Tell me about aesthetic composite veneers."
    ]
  },
  {
    id: "florence",
    name: "Sister Florence Nabukalu",
    title: "Head of Emergency Triage",
    department: "Emergency Dental Care",
    focus: "Acute dental trauma, pain rating indices, home remedies, and same-day walk-in priority.",
    avatarBg: "bg-[#0F9CAD]",
    desc: "Leader on our emergency floor. Nurse Florence secures immediate walk-in assessments for active trauma patients.",
    greeting: "Hello! Don't panic. You are in safe, professional clinical hands. On a scale of 1 to 10, how intense is your active pain right now? Describe any swelling so I can coordinate our immediate on-call clinicians.",
    presetQuestions: [
      "Emergency: My front tooth got chipped!",
      "I have severe throbbing pain keeping me awake.",
      "How do I reduce facial swelling at home?",
      "Can I walk in today without an appointment?"
    ]
  }
];

export default function AgentConsult({ onPreFillBooking }: AgentConsultProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent>(CLINICAL_AGENTS[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    raymond: [{ sender: "agent", text: CLINICAL_AGENTS[0].greeting, time: "Just now" }],
    sharon: [{ sender: "agent", text: CLINICAL_AGENTS[1].greeting, time: "Just now" }],
    allan: [{ sender: "agent", text: CLINICAL_AGENTS[2].greeting, time: "Just now" }],
    florence: [{ sender: "agent", text: CLINICAL_AGENTS[3].greeting, time: "Just now" }]
  });
  
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const activeHistory = messages[selectedAgent.id] || [];

  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: Message = { sender: "user", text: trimmed, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    
    setMessages(prev => ({
      ...prev,
      [selectedAgent.id]: [...(prev[selectedAgent.id] || []), userMsg]
    }));

    setInputValue("");
    setLoading(true);

    try {
      const formattedHistory = (messages[selectedAgent.id] || []).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: selectedAgent.id,
          message: trimmed,
          history: formattedHistory
        })
      });

      if (!response.ok) {
        throw new Error("Consult failed");
      }

      const data = await response.json();
      const agentMsg: Message = {
        sender: "agent",
        text: data.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), agentMsg]
      }));

    } catch (e) {
      console.error(e);
      const fallbackMsg: Message = {
        sender: "agent",
        text: `Consultation network busy. However, regarding "${trimmed}", please rest assured that early intervention prevents nerve disease. We strongly recommend scheduling a clinical assessment at Plot 748, Ham Mall Floor 3, where help is available 7 days a week.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), fallbackMsg]
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleApplyToBookingForm = () => {
    const notesContent = `Interactive consultation session with ${selectedAgent.name}:\n\n- Specialist Area: ${selectedAgent.title}\n- Subject Matter Discussed:\n${activeHistory.filter(m => m.sender === "user").map(m => `  • "${m.text}"`).join("\n")}`;
    onPreFillBooking(selectedAgent.department, notesContent);
  };

  return (
    <div id="ai-agents-workspace" className="bg-white  border border-gray-250 shadow-xs overflow-hidden flex flex-col lg:flex-row h-[620px] text-left">
      
      {/* Clinician Panel Sidebar */}
      <div className="w-full lg:w-72 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-150 flex flex-col overflow-y-auto shrink-0">
        <div className="p-4 border-b border-gray-150 bg-white">
          <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#17B8C9] font-mono flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5" />
            AI Specialist Board
          </span>
          <h3 className="font-sans font-bold text-gray-900 mt-1 text-sm">Select Expert Agent</h3>
          <p className="text-[10px] text-gray-500">Consult with individual health experts regarding symptoms or aesthetics.</p>
        </div>

        <div className="p-2 space-y-1 flex-1">
          {CLINICAL_AGENTS.map((agent) => {
            const isSelected = selectedAgent.id === agent.id;
            return (
              <button
                key={agent.id}
                onClick={() => {
                  setSelectedAgent(agent);
                }}
                className={`w-full p-3  text-left border transition-all flex items-start gap-2.5 cursor-pointer relative ${
                  isSelected
                    ? "bg-white border-[#17B8C9]/35 text-slate-900 shadow-2xs"
                    : "bg-transparent border-transparent text-gray-500 hover:bg-white/50"
                }`}
              >
                <div className="relative shrink-0 mt-0.5">
                  <div className={`w-8 h-8  ${agent.avatarBg} text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs`}>
                    {agent.name.replace("Dr. ", "").replace("Sister ", "").substring(0, 2)}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2  bg-emerald-500 border border-white" />
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <span className="font-sans font-bold text-gray-900 leading-tight block truncate">
                    {agent.name.split(",")[0]}
                  </span>
                  <span className="text-[9px] font-mono font-bold uppercase text-gray-400 block tracking-wide mt-0.5">
                    {agent.title.split("&")[0]}
                  </span>
                  <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1 font-normal">
                    {agent.focus}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        
        {/* Verification seal */}
        <div className="p-3 bg-white border-t border-gray-150 mt-auto text-left flex items-start gap-2 text-[10px]">
          <div className="w-4.5 h-4.5  bg-[#17B8C9]/10 flex items-center justify-center text-[#17B8C9] shrink-0 mt-0.5 border border-[#17B8C9]/20">
            <CheckCircle2 className="w-3 h-3" />
          </div>
          <div>
            <span className="block font-bold text-gray-850">Digital Registry Enabled</span>
            <span className="block text-[9px] text-gray-400 leading-normal font-normal">System matches symptoms with validated medical parameters.</span>
          </div>
        </div>
      </div>

      {/* Main Chat consultation panel */}
      <div className="flex-1 flex flex-col h-full bg-white">
        
        {/* Clinician header info card */}
        <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 text-left">
            <div className={`w-9 h-9  ${selectedAgent.avatarBg} text-white flex items-center justify-center font-bold shadow-xs`}>
              {selectedAgent.name.replace("Dr. ", "").replace("Sister ", "").substring(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-sans font-extrabold text-gray-950 text-sm">{selectedAgent.name}</span>
                <span className="text-[8px] font-mono font-bold tracking-widest uppercase bg-[#17B8C9]/10 text-[#0F9CAD] border border-[#17B8C9]/25 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                  <span className="w-1 h-1  bg-emerald-500 animate-pulse" />
                  Active Consult
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-medium">{selectedAgent.title} • {selectedAgent.focus}</p>
            </div>
          </div>

          <button
            onClick={handleApplyToBookingForm}
            className="hidden sm:inline-flex px-3 py-1.5 bg-[#17B8C9]/10 hover:bg-[#17B8C9] hover:text-white text-[#0F9CAD] text-[11px] font-bold  transition-all cursor-pointer items-center justify-center gap-1 border border-[#17B8C9]/20"
          >
            Apply to Booking
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        {/* Chat Stream Window */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-semibold">
          
          <AnimatePresence initial={false}>
            {activeHistory.map((msg, index) => {
              const isAgent = msg.sender === "agent";
              return (
                <div
                  key={index}
                  className={`flex ${isAgent ? "justify-start" : "justify-end"} items-start gap-2.5`}
                >
                  {isAgent && (
                    <div className={`w-7 h-7 rounded-sm ${selectedAgent.avatarBg} text-white font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5 font-mono`}>
                      {selectedAgent.name.substring(0, 2)}
                    </div>
                  )}

                  <div className={`max-w-[85%]  px-3.5 py-2 text-xs leading-relaxed font-medium ${
                    isAgent
                      ? "bg-gray-50 text-gray-800 border border-gray-150"
                      : "bg-[#17B8C9] text-white"
                  }`}>
                    <div className="whitespace-pre-line text-xs">
                      {msg.text}
                    </div>
                    <span className={`block text-[8px] font-mono font-medium ${isAgent ? "text-gray-400" : "text-cyan-100"} mt-0.5 text-right select-none`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </AnimatePresence>

          {/* Clinician Thinking State */}
          {loading && (
            <div className="flex justify-start items-start gap-2.5">
              <div className={`w-7 h-7 rounded-sm ${selectedAgent.avatarBg} text-white font-bold text-[9px] flex items-center justify-center shrink-0 mt-0.5 font-mono animate-pulse`}>
                {selectedAgent.name.substring(0, 2)}
              </div>
              <div className="bg-gray-50 border border-gray-150  px-3 py-2 flex items-center gap-2 max-w-sm">
                <div className="flex gap-1 shrink-0">
                  <span className="w-1.5 h-1.5  bg-[#17B8C9] animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5  bg-[#17B8C9] animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5  bg-[#17B8C9] animate-bounce" />
                </div>
                <span className="text-[10px] font-bold text-gray-400 font-mono">
                  {selectedAgent.name.split(" ")[1]} is formulating diagnosis...
                </span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input area with presets */}
        <div className="p-3 bg-white border-t border-gray-150 space-y-3.5">
          
          {/* Preset queries */}
          {!loading && (
            <div className="flex flex-wrap gap-1 items-center justify-start max-h-[80px] overflow-y-auto">
              <span className="text-[8px] font-bold font-mono text-gray-400 uppercase mr-1 flex items-center gap-0.5 tracking-wider">
                <HelpCircle className="w-3 h-3 text-[#17B8C9]" /> Topics:
              </span>
              {selectedAgent.presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  className="px-2 py-1 bg-[#17B8C9]/5 hover:bg-[#17B8C9]/10 border border-[#17B8C9]/15  text-[10px] text-[#0F9CAD] transition-colors font-bold cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="flex gap-1.5"
          >
            <input
              type="text"
              id="expert-chat-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={`Ask ${selectedAgent.name.split(",")[0]}...`}
              disabled={loading}
              className="flex-1  border border-gray-200 px-3 py-2 text-xs focus:border-[#17B8C9] outline-none text-gray-800"
            />
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className={`w-9 h-9  flex items-center justify-center transition-all ${
                inputValue.trim() && !loading
                  ? "bg-[#17B8C9] hover:bg-[#0F9CAD] text-white cursor-pointer"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Action on mobile */}
          <button
            onClick={handleApplyToBookingForm}
            className="sm:hidden w-full py-2 bg-[#17B8C9]/5 text-[#0F9CAD] font-bold text-xs  flex items-center justify-center gap-1 border border-[#17B8C9]/20"
          >
            Apply Consultation To Booking Form
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>

      </div>
    </div>
  );
}
