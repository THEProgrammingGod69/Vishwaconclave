"use client"
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SpeakerCard } from './ui/SpeakerCard';
import { Menu, X } from 'lucide-react';


interface Speaker {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
}

const domains = [
  'All',
  'Actors / Artists / Performers',
  'Political Leaders / Diplomats',
  'Army / Defence / Armed Forces',
  'Sports',
  'Business & Corporate Leaders',
  'Geopolitics, History & Society',
  'Law, Governance & Policy',
  'Science, Tech & Innovation',
  'Healthcare',
  'Motivation & Public Speaking',
];

const speakers: Record<string, Speaker[]> = {
  "Actors / Artists / Performers": [
    { id: "1", name: "Gashmeer Mahajani", title: "Actor", imageUrl: "/speakers/VC_GMahajani.jpeg" },
    { id: "2", name: "Priyanshu Punyawali", title: "Actor", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "3", name: "Mrunal Thakur", title: "Actress", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "4", name: "Mrinal Kulkarni", title: "Actress", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "5", name: "Subodh Bhave", title: "Actor", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "6", name: "Bela Shende", title: "Singer", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "7", name: "Satyajit Bhatkal", title: "Film-maker", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Political Leaders / Diplomats": [
    { id: "8", name: "Nitin Gadkari", title: "Union Minister, Road Transport & Highways", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "9", name: "Devendra Fadnavis", title: "CM of Maharashtra", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "10", name: "Shweta Shalini", title: "Advisor to CM Maharashtra", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "11", name: "Ranjit Rae", title: "Ambassador – India-Nepal", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "12", name: "T.C.A. Raghavan", title: "Ambassador – India-Pakistan", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "13", name: "Ronen Sen", title: "Ambassador – India-USA", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "14", name: "Smita Purshottam", title: "MEA Director", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "15", name: "Vijay Nambiar", title: "Former Indian Diplomat", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "16", name: "Sudhir Devare", title: "Director General", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "17", name: "Amb. Rajiv Dogra", title: "Diplomat", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Army / Defence / Armed Forces": [
    { id: "18", name: "Lt. Gen. Vinod Bhatia", title: "DGMO", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "19", name: "Vice Admiral Girish Luthra", title: "", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "20", name: "Vice Admiral Raman Puri", title: "", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "21", name: "Kamal Jit Singh", title: "Commander-in-Chief", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "22", name: "Shokin Chauhan", title: "Gurkha Officer", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "23", name: "Lt. Gen. Satish Dua", title: "Commander", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "24", name: "Anil Khosla", title: "Air Marshal", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "25", name: "Air Marshal Anil Chopra", title: "", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "26", name: "Bhushan Gokhale", title: "Air Marshal", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "27", name: "D. B. Shekatkar", title: "War Veteran", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Sports": [
    { id: "28", name: "Aditi Mutatkar", title: "Badminton Athlete", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "29", name: "Shruti Kotwal", title: "Ice Skater", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "30", name: "Simon Taufel", title: "Cricket Umpire", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Business & Corporate Leaders": [
    { id: "31", name: "Pramod Kumar", title: "MD, Barclays", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "32", name: "Mohan Savarkar", title: "VP, Tata Motors", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "33", name: "Parag Satpute", title: "Director, Bridgestone", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "34", name: "Hanmantrao Gaikwad", title: "Founder, Bharat Vikas Group", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "35", name: "Inna Braverman", title: "Co-Founder, Eco-Wave Power", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "36", name: "Kirti Bihade", title: "Founder, DatasmithAI", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "37", name: "Kiran Khalap", title: "Co-Founder, chlorophyll", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Geopolitics, History & Society": [
    { id: "38", name: "Abhijit Iyer Mitra", title: "Geopolitical Expert", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "39", name: "Disha Ahluwalia", title: "Archaeologist", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "40", name: "Medha Bhaskaran", title: "Historian", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "41", name: "Raga Olga D’Silvia", title: "LGBTQ Speaker", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Law, Governance & Policy": [
    { id: "42", name: "Abha Singh", title: "Lawyer", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "43", name: "Ujjwal Nikam", title: "Advocate", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Science, Tech & Innovation": [
    { id: "44", name: "C. P. Ramanarayan", title: "Scientist, DRDO", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "45", name: "Sanjay Katkar", title: "Co-Founder, Quick Heal", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "46", name: "Dr. Ajai Chowdhry", title: "Co-Founder, HCL", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "47", name: "Utpal Chakraborty", title: "Head of AI, YES Bank", imageUrl: "/professional-headshot-of-indian-professor.png" },
    { id: "48", name: "Dr. Gaurav Pradhan", title: "Data Scientist", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Healthcare": [
    { id: "49", name: "Dr. Kamini Rao", title: "Gynecologist, Padma Shri", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
  "Motivation & Public Speaking": [
    { id: "50", name: "Rakesh Godhwani", title: "Anchor / Speaker", imageUrl: "/professional-headshot-of-indian-professor.png" },
  ],
};


// Create "All" category with all speakers
const allSpeakers: Speaker[] = Object.values(speakers).flat();

interface WhyVcSectionProps {
  isVisible: boolean;
}
export function WhyVcSection({ isVisible }: WhyVcSectionProps)
 {
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const currentSpeakers = selectedDomain === 'All' ? allSpeakers : speakers[selectedDomain] || [];

  const handleDomainSelect = (domain: string) => {
    setSelectedDomain(domain);
    setIsSidebarOpen(false);
  };

  return (
    <div 
      className="absolute inset-0 w-full h-screen flex bg-[#0a0a0a] pointer-events-none"
      style={{ 
        opacity: isVisible ? 1 : 0,
        visibility: isVisible ? 'visible' : 'hidden'
      }}
    >
      {/* Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 z-40 pointer-events-auto"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed left-0 top-0 h-full w-80 bg-[#1a1a1a] border-r border-[#333] p-6 overflow-y-auto z-50 pointer-events-auto"
          >
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-[#ffd700] text-3xl">Speaker Domains</h1>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-[#ffd700] hover:text-[#7b2cbf] transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            <nav className="space-y-2">
              {domains.map((domain) => (
                <button
                  key={domain}
                  onClick={() => handleDomainSelect(domain)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                    selectedDomain === domain
                      ? 'bg-[#7b2cbf] text-[#ffd700] shadow-lg'
                      : 'text-[#b8b8b8] hover:bg-[#2a2a2a] hover:text-[#ffd700]'
                  }`}
                >
                  {domain}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto mt-10 p-8 pointer-events-auto">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 relative">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="absolute left-0 top-0 text-[#ffd700] hover:text-[#7b2cbf] transition-colors p-2 hover:bg-[#1a1a1a] rounded-lg pointer-events-auto"
            >
              <Menu size={32} />
            </button>
            <div className="text-center">
              <h1 className="text-[#ffd700] text-4xl mb-2">Our Speakers</h1>
              <p className="text-[#b8b8b8] text-xl">{selectedDomain}</p>
            </div>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDomain}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr"
            >
              {currentSpeakers.map((speaker, index) => (
                <motion.div
                  key={speaker.id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, y: 100 }}
                  transition={{ 
                    duration: 0.25, 
                    delay: index * 0.03,
                    ease: 'easeInOut' 
                  }}
                  className="flex"
                >
                  <SpeakerCard
                    name={speaker.name}
                    title={speaker.title}
                    imageUrl={speaker.imageUrl}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
